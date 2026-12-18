import Link from "@/components/site-link";
import { ReadingPage } from "@/components/reading-page";

export default function NotFound() {
  return (
    <ReadingPage title="Page not found" intro="This page may have moved.">
      <p><Link href="/">Check your own username</Link>, browse the <Link href="/guides">privacy guides</Link>, or <Link href="/contact">report a broken link</Link>.</p>
    </ReadingPage>
  );
}
