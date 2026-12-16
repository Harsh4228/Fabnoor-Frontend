import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import { optimized } from "../utils/image";

// Full screen photos: pinch, double tap, mouse wheel, swipe, arrow keys, Esc,
// swipe down to close, and the phone's back button.
const PhotoViewer = ({ images, index, onClose, onView, alt }) => {
  const closed = useRef(false);

  useEffect(() => {
    // one extra history entry, so "back" closes the viewer instead of the page
    if (!window.history.state?.viewer) {
      window.history.pushState({ ...window.history.state, viewer: true }, "");
    }
    const onPop = () => {
      closed.current = true;
      onClose();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [onClose]);

  const close = () => {
    if (!closed.current) window.history.back(); // triggers onPop above
  };

  const single = images.length < 2;

  return (
    <Lightbox
      open
      close={close}
      index={index}
      slides={images.map((src) => ({ src: optimized(src, 2400), thumbnail: optimized(src, 200), alt }))}
      plugins={single ? [Zoom] : [Zoom, Counter, Thumbnails]}
      zoom={{ maxZoomPixelRatio: 1, scrollToZoom: true, doubleTapDelay: 300 }}
      controller={{ closeOnPullDown: true, closeOnBackdropClick: true }}
      carousel={{ finite: single }}
      thumbnails={{ width: 60, height: 80, border: 1, padding: 0 }}
      on={{ view: ({ index: i }) => onView(i) }}
      render={single ? { buttonPrev: () => null, buttonNext: () => null } : undefined}
    />
  );
};

PhotoViewer.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string).isRequired,
  index: PropTypes.number.isRequired,
  onClose: PropTypes.func.isRequired,
  onView: PropTypes.func.isRequired,
  alt: PropTypes.string,
};

export default PhotoViewer;
