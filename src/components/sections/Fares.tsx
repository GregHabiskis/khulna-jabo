import { Card, Link, Table } from "@heroui/react";
import { ArrowRight, Info } from "lucide-react";
import { site } from "@/config/site";

const rows = [
  {
    label: "Base fare",
    amount: site.fares.base,
    note: "The starting fare for a ride.",
  },
  {
    label: "Per kilometre",
    amount: site.fares.perKm,
    note: "Added for each kilometre travelled.",
  },
  {
    label: "Minimum fare",
    amount: site.fares.minimum,
    note: "The lowest fare for a short trip.",
  },
];

export default function Fares() {
  return (
    <section
      id="fares"
      aria-labelledby="fares-title"
      className="border-t border-border/70"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div className="lg:pt-2">
          <h2
            id="fares-title"
            className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl"
          >
            A fare you can work out.
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            No surge meter and no mystery total. Three numbers cover every trip,
            and the rider confirms the fare before you set off.
          </p>

          <div className="mt-6 flex gap-3 rounded-2xl border border-border/80 bg-accent-soft p-4">
            <Info
              className="mt-0.5 size-4 shrink-0 text-accent-soft-foreground"
              aria-hidden="true"
            />
            <p className="text-sm leading-6 text-accent-soft-foreground">
              {site.fares.note}
            </p>
          </div>

          <Link
            href="#book"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium no-underline hover:no-underline"
          >
            Book a ride
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <Card className="gap-0 overflow-hidden rounded-3xl border-border/80 bg-surface p-2 shadow-surface sm:p-2.5">
          <Table>
            <Table.ScrollContainer>
              <Table.Content
                aria-label="Motorbike taxi fares in Khulna, in Bangladeshi taka"
                className="sm:min-w-[520px]"
              >
                <Table.Header>
                  <Table.Column isRowHeader>Charge</Table.Column>
                  <Table.Column>Fare ({site.fares.currency})</Table.Column>
                  <Table.Column className="hidden sm:table-cell">
                    What it means
                  </Table.Column>
                </Table.Header>
                <Table.Body>
                  {rows.map((row) => (
                    <Table.Row key={row.label}>
                      <Table.Cell>
                        <span className="block font-medium text-foreground">
                          {row.label}
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-muted sm:hidden">
                          {row.note}
                        </span>
                      </Table.Cell>
                      <Table.Cell>
                        <span className="text-lg font-semibold tabular-nums text-foreground">
                          {site.fares.currency}
                          {row.amount}
                        </span>
                      </Table.Cell>
                      <Table.Cell className="hidden text-sm text-muted sm:table-cell">
                        {row.note}
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Content>
            </Table.ScrollContainer>

            <Table.Footer className="px-3 pb-1 pt-3">
              <p className="text-xs leading-5 text-muted">
                All fares are in BDT and paid in cash at drop-off.
              </p>
            </Table.Footer>
          </Table>
        </Card>
      </div>
    </section>
  );
}