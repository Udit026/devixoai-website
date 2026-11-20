import Page from "../components/Page";
import Button from "../components/Button";

// 404 page — galat URL par dikhta hai.
export default function NotFound() {
  return (
    <Page title="Page not found — Devixo India" description="This page could not be found.">
      <section className="container-x py-24">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-hero font-bold">We couldn’t find that page.</h1>
        <p className="mt-5 max-w-xl text-lead text-body">The link may be old or mistyped. Start from the home page or browse our products.</p>
        <div className="mt-7 flex gap-3">
          <Button to="/">Go to home</Button>
          <Button to="/products" variant="outline">View products</Button>
        </div>
      </section>
    </Page>
  );
}
