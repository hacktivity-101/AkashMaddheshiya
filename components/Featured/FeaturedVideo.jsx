import { assetPath } from "../../lib/assetPath";

export default function FeaturedVideo() {
  return (
    <figure className="akash-about-portrait">
      <img src={assetPath("/akash-portrait.png")} alt="Akash Maddheshiya" loading="lazy" />
      <figcaption><span>GET TO KNOW ME</span><b>01 — 04</b></figcaption>
    </figure>
  );
}
