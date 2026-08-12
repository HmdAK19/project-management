import { useCallback, useState } from "react";
import { createRoot } from "react-dom/client";

import { VirtualList } from "../../src/shared/components/virtualization/VirtualList";

const INITIAL_ITEM_COUNT = 10_000;
const PAGE_SIZE = 100;

const createItems = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    id: index,
    label: `Virtual item ${index}`,
  }));

export const Skeletons = ({ count }: { count: number }) => (
  <div data-testid="page-loader">Loading {count}</div>
);

export const VirtualListFixture = () => {
  const [items, setItems] = useState(() => createItems(INITIAL_ITEM_COUNT));
  const [isFetchingNextPage, setIsFetchingNextPage] = useState(false);
  const [requestCount, setRequestCount] = useState(0);

  const loadMore = useCallback(() => {
    setRequestCount((count) => count + 1);
    setIsFetchingNextPage(true);
    window.setTimeout(() => {
      setItems((current) => [
        ...current,
        ...createItems(current.length + PAGE_SIZE).slice(current.length),
      ]);
      setIsFetchingNextPage(false);
    }, 50);
  }, []);

  return (
    <main>
      <output data-testid="item-count">{items.length}</output>
      <output data-testid="request-count">{requestCount}</output>
      <VirtualList
        ariaLabel="Large virtual list"
        data={items}
        getItemKey={(item) => item.id}
        hasNextPage={requestCount === 0}
        isFetchingNextPage={isFetchingNextPage}
        loadMore={loadMore}
        renderItem={(item) => (
          <div data-testid="virtual-item" style={{ height: 40 }}>
            {item.label}
          </div>
        )}
        size={{ height: 400, width: 600 }}
        skeletons={Skeletons}
      />
    </main>
  );
};

const root = document.getElementById("root");
if (!root) throw new Error("Missing fixture root element.");

createRoot(root).render(<VirtualListFixture />);
