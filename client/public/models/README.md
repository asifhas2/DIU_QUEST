# DIU QUEST 3D Explorer Model Asset Directory

Place your custom 3D character explorer model here as:
`client/public/models/explorer.glb`

### Technical Specifications & Constraints:
- **File Format:** Binary `.glb` (or `.gltf` bundle)
- **Target File Size:** $\le 2\text{ MB}$ (recommended)
- **Compression:** Draco geometry compression recommended (`gltf-pipeline -d` or Blender Draco export)
- **Scale:** Centered at origin $(0, 0, 0)$, height approx $1.0\text{m}$ to $1.5\text{m}$ in Three.js world units
- **Named Animation Clips (optional / recommended):**
  - `idle`: Gentle breathing / scouting stance
  - `walk`: Forward stepping / marching cycle
  - `celebrate`: Victory leap / cheering gesture
  - `point`: Pointing forward to the next unlocked milestone node
  - `locked`: Confused / pondering stance

### Automatic Drop-in Behavior:
The 3D roadmap engine automatically checks for `/models/explorer.glb`. If present, it loads the model with Draco decompression; if absent or loading fails, it gracefully uses the built-in stylized low-poly DIU Pathfinder mascot character with procedural animations.
