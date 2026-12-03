# Motion audit

The public site uses a Vite browser entry, React Router, lazy routes and server-rendered HTML. Header, menu and footer live outside the route outlet. Business content comes from the existing catalogue.

| Surface | Finding before the update | Implementation |
| --- | --- | --- |
| Route effects | Every pathname imported Lenis, GSAP and ScrollTrigger and recreated the wheel controller. Back navigation always jumped to the top. | One persistent adaptive controller and destination-commit effects. Native scroll and Intersection Observer handle the process timeline. |
| Homepage media | The hero already used viewport and document visibility, a poster and a visitor playback control. The showroom and story already reserved media dimensions. | Share the device policy with autoplay and story observation. Preserve the image stack, explicit playback and keyboard selection. |
| Interaction | Pricing already used query parameters. FAQ used local expansion and Motion for the icon. Contact tracked a real pending request. | Animate the selected content, make collapsed answers inert and expose the pending button state. |
| CSS | Individual components provided entrances, hover transitions and reduced-motion overrides. | Route entrances have one owner. Card and section reveals use shared timing values. |
| Other animation code | The optional component demos and standalone brand-engine modules have their own animation implementations. | The production route controller does not initialize those engines or load GSAP for ordinary page scrolling. |

The baseline was measured on the existing production output before rebuilding. See the performance report for measurements and scope.
