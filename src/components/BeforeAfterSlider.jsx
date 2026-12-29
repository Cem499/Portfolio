// Before/after comparison. A native range input serves keyboard and screen readers; mouse and
// touch drag anywhere on the frame through pointer events, because iOS moves a range input
// only when the touch starts on its thumb. The static project pages embed the small inline
// script below once (BEFORE_AFTER_SCRIPT).
// `width`/`height`: intrinsic size of both images. The default 16:10 pair spans the column;
// any other pair keeps its ratio and is shown at most at its own width. The before image is
// the LCP element (the after image starts half clipped), so it gets the high priority.
// `priority={false}`: a slider further down the page, both images load lazily.
// `position`/`onPosition`: a hydrated page (start page) drives the handle through React
// instead of the inline script.
export default function BeforeAfterSlider({ before, after, labels, width = 1440, height = 900, priority = true, position = 50, onPosition }) {
  const loading = priority ? undefined : 'lazy'
  const drag = onPosition
    ? (event) => {
        const frame = event.currentTarget
        if (event.type === 'pointerdown') return frame.setPointerCapture(event.pointerId)
        if (!frame.hasPointerCapture(event.pointerId)) return
        const box = frame.getBoundingClientRect()
        const next = Math.min(100, Math.max(0, ((event.clientX - box.left) / box.width) * 100))
        frame.querySelector('.ba-range').value = next
        onPosition(next)
      }
    : undefined
  const custom = width !== 1440 || height !== 900
  return (
    <figure className={custom ? 'ba ba-custom' : 'ba'} data-ba style={custom ? { maxWidth: `${width}px` } : undefined}>
      <div className="ba-frame" style={custom ? { aspectRatio: `${width} / ${height}` } : undefined} onPointerDown={drag} onPointerMove={drag} onPointerUp={drag}>
        <img className="ba-img" src={before.src} srcSet={before.srcSet} sizes={before.sizes} width={width} height={height} alt={before.alt} fetchpriority={priority ? 'high' : undefined} loading={loading} decoding="async" />
        <div className="ba-after" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
          <img className="ba-img" src={after.src} srcSet={after.srcSet} sizes={after.sizes} width={width} height={height} alt={after.alt} loading={loading} decoding="async" />
        </div>
        <div className="ba-line" style={{ left: `${position}%` }} aria-hidden="true">
          <span className="ba-handle"></span>
        </div>
        <span className="ba-tag ba-tag-before" aria-hidden="true">{labels.before}</span>
        <span className="ba-tag ba-tag-after" aria-hidden="true">{labels.after}</span>
        <input className="ba-range" type="range" min="0" max="100" defaultValue="50" step="1" aria-label={labels.handle} onInput={onPosition ? (event) => onPosition(Number(event.target.value)) : undefined} />
      </div>
    </figure>
  )
}

export const BEFORE_AFTER_SCRIPT = `document.querySelectorAll('[data-ba]').forEach(function (el) {
  var frame = el.querySelector('.ba-frame'), range = el.querySelector('.ba-range'), after = el.querySelector('.ba-after'), line = el.querySelector('.ba-line');
  function show(p) { after.style.clipPath = 'inset(0 0 0 ' + p + '%)'; line.style.left = p + '%'; }
  function drag(e) {
    if (!frame.hasPointerCapture(e.pointerId)) return;
    var box = frame.getBoundingClientRect(), p = Math.min(100, Math.max(0, (e.clientX - box.left) / box.width * 100));
    range.value = p;
    show(p);
  }
  frame.addEventListener('pointerdown', function (e) { frame.setPointerCapture(e.pointerId); });
  frame.addEventListener('pointermove', drag);
  frame.addEventListener('pointerup', drag);
  range.addEventListener('input', function () { show(range.value); });
  show(range.value);
});`
