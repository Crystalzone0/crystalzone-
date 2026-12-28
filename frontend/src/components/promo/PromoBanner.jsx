import Button from '../ui/Button.jsx';
import { ROUTES } from '../../utils/constants.js';

/** "Sparkle for less" banner. It only appears when the shop really has products on sale. */
export default function PromoBanner({ saleCount }) {
  if (!saleCount) return null;

  return (
    <section className="container-cz">
      <div className="relative overflow-hidden rounded-3xl bg-charcoal px-6 py-12 text-center sm:px-12 sm:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full border border-gold/20" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full border border-gold/20" />
        <p className="relative text-xs uppercase tracking-[0.35em] text-gold">Limited offers</p>
        <h2 className="relative mt-3 font-serif text-4xl text-white sm:text-5xl">Sparkle for less</h2>
        <p className="relative mx-auto mt-3 max-w-md text-sm text-cream/75 sm:text-base">
          {saleCount} {saleCount === 1 ? 'piece is' : 'pieces are'} on sale right now. Grab your favourites before they are gone.
        </p>
        <Button to={`${ROUTES.shop}?onSale=true`} size="lg" className="relative mt-7">
          Shop the sale
        </Button>
      </div>
    </section>
  );
}