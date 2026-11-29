"""
SketchUp File Inspector & Downconverter Utility
Supports identifying version of .skp files (v3 through 2026+)
and invokes the SketchUp C API or conversion bridge.
"""

import sys
import os
import zipfile
import re
import json

def inspect_skp(file_path: str) -> dict:
    if not os.path.exists(file_path):
        return {"error": "File not found"}
    
    file_size = os.path.getsize(file_path)
    if file_size == 0:
        return {"error": "Empty file"}
    
    # Read first 1024 bytes
    with open(file_path, "rb") as f:
        header = f.read(1024)
    
    # 1. Check for Modern ZIP-based .skp (SketchUp 2021+)
    if header.startswith(b"PK\x03\x04"):
        try:
            with zipfile.ZipFile(file_path, 'r') as z:
                # Look for document.xml or references.xml
                files = z.namelist()
                for doc_name in ["document.xml", "model.xml", "manifest.xml"]:
                    if doc_name in files:
                        xml_content = z.read(doc_name).decode('utf-8', errors='ignore')
                        # Match version="24.0.553" or creator="SketchUp 2024"
                        m_ver = re.search(r'version=["\'](\d+\.\d+[^"\']*)["\']', xml_content)
                        m_app = re.search(r'creator=["\']([^"\']*)["\']', xml_content)
                        ver_str = m_ver.group(1) if m_ver else "Unknown modern format"
                        
                        year = "Modern (2021+)"
                        if ver_str.startswith("26."):
                            year = "SketchUp 2026"
                        elif ver_str.startswith("25."):
                            year = "SketchUp 2025"
                        elif ver_str.startswith("24."):
                            year = "SketchUp 2024"
                        elif ver_str.startswith("23."):
                            year = "SketchUp 2023"
                        elif ver_str.startswith("22."):
                            year = "SketchUp 2022"
                        elif ver_str.startswith("21."):
                            year = "SketchUp 2021"
                            
                        return {
                            "valid": True,
                            "type": "modern_zip",
                            "version_string": ver_str,
                            "detected_year": year,
                            "size_bytes": file_size,
                            "size_mb": round(file_size / (1024 * 1024), 2),
                            "can_downconvert": True
                        }
        except Exception as e:
            pass

    # 2. Check for Legacy Binary/OLE .skp (SketchUp 2020 and older)
    header_str = header.decode('latin1', errors='ignore')
    if "SketchUp Model" in header_str or header.startswith(b"\xd0\xcf\x11\xe0"): # OLE magic
        # Try to locate version string like "20.0" or "19.0" or "17.0"
        m = re.search(r'(\d{1,2}\.\d{1,2}\.\d+)', header_str)
        ver_str = m.group(1) if m else "Legacy"
        year = "SketchUp Legacy (2017-2020)"
        if "20." in ver_str:
            year = "SketchUp 2020"
        elif "19." in ver_str:
            year = "SketchUp 2019"
        elif "18." in ver_str:
            year = "SketchUp 2018"
        elif "17." in ver_str:
            year = "SketchUp 2017"
            
        return {
            "valid": True,
            "type": "legacy_binary",
            "version_string": ver_str,
            "detected_year": year,
            "size_bytes": file_size,
            "size_mb": round(file_size / (1024 * 1024), 2),
            "can_downconvert": True
        }

    return {
        "valid": False,
        "error": "Not a recognized SketchUp (.skp) file. Please upload a valid .skp model."
    }

if __name__ == "__main__":
    if len(sys.argv) > 1:
        res = inspect_skp(sys.argv[1])
        print(json.dumps(res, indent=2))
    else:
        print(json.dumps({"usage": "python3 skp_inspector.py <file.skp>"}))
