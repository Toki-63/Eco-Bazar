# Reading the .fig file offline (no Figma MCP needed)
1. `unzip Ecobazar*.fig -d figsrc`  (gives canvas.fig, images/, meta.json, thumbnail.png)
2. Decompress chunks with Node 22: chunk0 = zlib.inflateRawSync -> schema.bin, chunk1 = zlib.zstdDecompressSync -> data.bin (chunks are uint32-LE length-prefixed after the 12-byte header)
3. `python3 figparse.py figsrc/canvas.fig figsrc/canvas.json` then use tree.py (N = node dict by "session:local" id, children(id)).
Notes: images/ files are named by the image-paint hash. Homepage sections are INSTANCES of SYMBOLs on the "Main Components" page, so their text/children must be read from the SYMBOL nodes.
