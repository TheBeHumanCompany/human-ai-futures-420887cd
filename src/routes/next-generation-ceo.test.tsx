import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

import { ENROLLMENT_DEADLINE, INSTALLMENT_AMOUNT, PaymentCtas } from "./next-generation-ceo";

const PAY_FULL_URL = "https://buy.stripe.com/fZu4gA8OD8hPbjkfD23F613";
const PAY_INSTALLMENTS_URL = "https://buy.stripe.com/eVqeVe6Gvbu11IK2Qg3F612";
const CALENDLY_URL = "https://calendly.com/thebehumancompany/the-next-generation-ceo";

describe("Next Generation CEO enrollment", () => {
  test("enrollment ends on Thursday, December 31, 2026", () => {
    expect(ENROLLMENT_DEADLINE).toBe("2026-12-31");
    const deadline = new Date(`${ENROLLMENT_DEADLINE}T00:00:00Z`);
    expect(deadline.getUTCFullYear()).toBe(2026);
    expect(deadline.getUTCMonth()).toBe(11);
    expect(deadline.getUTCDate()).toBe(31);
    expect(deadline.getUTCDay()).toBe(4);
  });
});

describe("Next Generation CEO payment calls-to-action", () => {
  test("each of the two installments costs $1,850", () => {
    expect(INSTALLMENT_AMOUNT).toBe(1850);
    expect(INSTALLMENT_AMOUNT * 2).toBe(3700);
  });
  test("both payment options show their exact prices and open the supplied Stripe checkouts in new tabs", () => {
    const html = renderToStaticMarkup(<PaymentCtas />);

    expect(html).toContain(`href="${PAY_FULL_URL}"`);
    expect(html).toContain(`href="${PAY_INSTALLMENTS_URL}"`);
    expect(html).toContain("PAY IN FULL");
    expect(html).toContain("$3,500");
    expect(html).toContain("PAY IN 2 INSTALLMENTS");
    expect(html).toContain("$1,850 × 2 MONTHS");
    expect(html).not.toContain("RESERVE YOUR SEAT");
    expect(html.match(/target="_blank"/g)).toHaveLength(3);
  });

  test("Talk to Shane First opens the supplied Calendly page in a new tab", () => {
    const html = renderToStaticMarkup(<PaymentCtas tone="cream" />);

    expect(html).toContain(`href="${CALENDLY_URL}"`);
    expect(html).toContain("TALK TO SHANE FIRST");
  });

  test("the enrollment-box payment group omits only the secondary call action", () => {
    const html = renderToStaticMarkup(<PaymentCtas showTalk={false} />);

    expect(html).toContain(PAY_FULL_URL);
    expect(html).toContain(PAY_INSTALLMENTS_URL);
    expect(html).not.toContain(CALENDLY_URL);
    expect(html.match(/target="_blank"/g)).toHaveLength(2);
  });
});
