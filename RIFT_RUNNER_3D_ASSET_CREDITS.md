# Rift Runner — 3D player asset

- **Model:** Smooth Male Casual, Animated Men Pack
- **Creator:** Quaternius
- **Source mirror:** https://huggingface.co/datasets/codepawl/quaternius-glb
- **Original pack:** https://quaternius.com/packs/animatedmen.html
- **License:** CC0 1.0 (public-domain dedication)
- **GLB:** `engine/animatedmen__Smooth_Male_Casual/animatedmen__Smooth_Male_Casual.glb`
- **Runtime clips:** `Man_Idle`, `Man_Run`, `Man_Jump`, and `Man_RunningJump`
- **Runtime loader:** Three.js 0.187.0 / GLTFLoader (MIT)
- **Runtime asset URL:** https://huggingface.co/datasets/codepawl/quaternius-glb/resolve/main/engine/animatedmen__Smooth_Male_Casual/animatedmen__Smooth_Male_Casual.glb

The 3D player is rendered in a transparent WebGL canvas over the existing 2D game canvas. Existing platform collision, physics, and keyboard, mouse, and touch inputs remain in the game. If the remote model or 3D runtime cannot load, the original canvas-drawn character remains as a fallback.
