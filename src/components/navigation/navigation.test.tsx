import { Circle, Square, Triangle, Star } from "lucide-react";
import { createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vite-plus/test";

import { Header } from "./Header";
import { IosTabBar } from "./ios/IosTabBar";
import { Layout, LayoutFooter } from "./Layout";

const destinations = [
  { id: "alpha", label: "Alpha", icon: Circle },
  { id: "beta", label: "Beta", icon: Square },
  { id: "gamma", label: "Gamma", icon: Triangle },
  { id: "delta", label: "Delta", icon: Star },
] as const;
const noop = () => {};

describe("reusable navigation composition", () => {
  it("renders a different app catalog and supplied links, without app context or router", () => {
    const html = renderToStaticMarkup(
      <Layout
        dark={false}
        portalContainer={createRef<HTMLDivElement>()}
        header={
          <Header
            title="Library"
            leading={<a href="/back">Back</a>}
            trailing={<button>Options</button>}
          />
        }
        footer={
          <LayoutFooter>
            <IosTabBar
              tabs={destinations.slice(0, 3)}
              search={destinations[3]}
              activeId="beta"
              renderLink={(destination, props) => (
                <a href={`/${destination.id}`} {...props}>
                  {props.children}
                </a>
              )}
              onSelect={noop}
            />
          </LayoutFooter>
        }
      >
        <p>Content</p>
      </Layout>,
    );
    expect(html).toContain("<header");
    expect(html).toContain("<main");
    expect(html).toContain("<footer");
    expect(html).toContain('href="/alpha"');
    // The search tab stands apart, as its own circle, and the bar has no More.
    expect(html).toContain('href="/delta"');
    expect(html).toContain('data-mobile-slot="beta" data-selected="true"');
    expect(html).not.toContain("More");
  });
});
