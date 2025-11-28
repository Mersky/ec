import Script from 'next/script'

type InstagramFeedProps = {
  id: string;
};

export default function InstagramFeed({id}: InstagramFeedProps) {
  return (
    <>
      <div
        className="taggbox w-full h-full overflow-hidden object-cover"
        data-widget-id={id}
        website="1"
      ></div>

      <Script
        src="https://widget.taggbox.com/embed.min.js"
        strategy="afterInteractive"  // Sayfa interaktif olduktan sonra yükle
      />
    </>
  );
}