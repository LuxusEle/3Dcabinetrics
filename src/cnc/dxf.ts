// src/cnc/dxf.ts
export function panelsToDXF(nestedSheets): Blob {
  // Emit minimal DXF text, return Blob for download
  return new Blob(["0\nSECTION\n...\n0\nEOF"], { type: 'application/dxf' });
}