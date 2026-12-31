import {createRoot} from "react-dom/client";
import {createPortal} from "react-dom";
import {GlassLayer} from "./upstream/glass-layer";
import {getGlassEngine} from "./upstream/engine";

// Only canvases belong to React. Routing, forms and the pen surface retain
// their native event handlers, focus and state. No render on input or scroll.
export function mountGlass() {
  const engine = getGlassEngine();
  if (!engine) return null;
  // Queue only the clear shader here, during the caller's idle slot.
  engine.prepare([]);
  const hosts = Array.from(document.querySelectorAll("[data-glass-host]"));
  const root = createRoot(document.createDocumentFragment());
  // GlassLayer reads the computed --glass-tint directly from each host.
  const optics = {
    refraction: 1.12, saturation: 1.18, borderAlpha: 0.24, borderColor: "#fff",
    // Catch more light on the bevel without making the whole surface milky.
    fresnel: 1.26, reflection: 1.22, caustic: 1.24, mirror: 1.15
  };
  root.render(hosts.map((host, i) => {
    const fixed = host.dataset.glassHost === "fixed";
    return createPortal(
      <GlassLayer material="clear" optics={optics} tint={fixed ? 0.34 : 0.17}
        blur={fixed ? 5 : 1.5} swell={host.hasAttribute("data-swell")} pull={false}
        except=".search-results,.fav-overlay,.legal-overlay,.toast,dialog,#libResults,#qualList,#quickList,.desk-toolbar" />,
      host, i
    );
  }));
  return () => root.unmount();
}
