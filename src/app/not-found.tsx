import { ButtonLink, PageHeader } from "@/components/brand";

export default function NotFound() {
  return (
    <>
      <PageHeader solid="Off" outline="target">
        <p>That page isn’t here. It may have moved, or the address may be mistyped.</p>
      </PageHeader>
      <div className="shell flex flex-wrap gap-3 py-14">
        <ButtonLink look="royal" href="/">
          Go to the home page
        </ButtonLink>
        <ButtonLink look="royal" href="/matches">
          See the matches
        </ButtonLink>
      </div>
    </>
  );
}
