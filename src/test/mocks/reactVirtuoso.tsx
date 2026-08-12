import type {
  ComponentType,
  CSSProperties,
  ElementType,
  ReactNode,
} from "react";

type KeyFactory<T> = (index: number, item: T) => string | number;

type VirtualBaseProps<T> = {
  "aria-label"?: string;
  data: T[];
  computeItemKey?: KeyFactory<T>;
  endReached?: (index: number) => void;
  style?: CSSProperties;
};

type VirtuosoProps<T> = VirtualBaseProps<T> & {
  itemContent: (index: number, item: T) => ReactNode;
  overscan?: number;
  components?: { Footer?: ComponentType };
};

type GridProps<T> = VirtualBaseProps<T> & {
  itemContent: (index: number, item: T) => ReactNode;
  overscan?: number;
  components?: {
    List?: ComponentType<React.HTMLAttributes<HTMLDivElement>>;
    Item?: ComponentType<React.HTMLAttributes<HTMLDivElement>>;
    Footer?: ComponentType;
  };
};

type TableProps<T> = VirtualBaseProps<T> & {
  components?: {
    Table?: ElementType;
    TableHead?: ElementType;
    TableRow?: ElementType;
    TableBody?: ElementType;
  };
  fixedHeaderContent?: () => ReactNode;
  fixedFooterContent?: () => ReactNode;
  itemContent: (index: number, item: T) => ReactNode;
  increaseViewportBy?: number;
};

const EndReachedControl = ({
  count,
  onEndReached,
}: {
  count: number;
  onEndReached?: (index: number) => void;
}) => (
  <button
    aria-label="Reach virtual end"
    onClick={() => onEndReached?.(Math.max(count - 1, 0))}
  />
);

export const Virtuoso = <T,>({
  "aria-label": ariaLabel,
  data,
  itemContent,
  computeItemKey,
  endReached,
  components,
  overscan,
  style,
}: VirtuosoProps<T>) => {
  const Footer = components?.Footer;

  return (
    <div aria-label={ariaLabel} data-overscan={overscan} style={style}>
      {data.map((item, index) => (
        <div key={computeItemKey?.(index, item) ?? index}>
          {itemContent(index, item)}
        </div>
      ))}
      <EndReachedControl count={data.length} onEndReached={endReached} />
      {Footer ? <Footer /> : null}
    </div>
  );
};

export const VirtuosoGrid = <T,>({
  "aria-label": ariaLabel,
  data,
  itemContent,
  computeItemKey,
  endReached,
  components,
  overscan,
  style,
}: GridProps<T>) => {
  const List = components?.List ?? "div";
  const Item = components?.Item ?? "div";
  const Footer = components?.Footer;

  return (
    <div aria-label={ariaLabel} data-overscan={overscan} style={style}>
      <List>
        {data.map((item, index) => (
          <Item key={computeItemKey?.(index, item) ?? index}>
            {itemContent(index, item)}
          </Item>
        ))}
      </List>
      <EndReachedControl count={data.length} onEndReached={endReached} />
      {Footer ? <Footer /> : null}
    </div>
  );
};

export const TableVirtuoso = <T,>({
  "aria-label": ariaLabel,
  data,
  components,
  itemContent,
  computeItemKey,
  endReached,
  fixedHeaderContent,
  fixedFooterContent,
  increaseViewportBy,
  style,
}: TableProps<T>) => {
  const Table = components?.Table ?? "table";
  const TableHead = components?.TableHead ?? "thead";
  const TableBody = components?.TableBody ?? "tbody";
  const TableRow = components?.TableRow ?? "tr";

  return (
    <div
      aria-label={ariaLabel}
      data-overscan={increaseViewportBy}
      style={style}
    >
      <Table>
        <TableHead>{fixedHeaderContent?.()}</TableHead>
        <TableBody>
          {data.map((item, index) => (
            <TableRow key={computeItemKey?.(index, item) ?? index}>
              {itemContent(index, item)}
            </TableRow>
          ))}
          {fixedFooterContent?.()}
        </TableBody>
      </Table>
      <EndReachedControl count={data.length} onEndReached={endReached} />
    </div>
  );
};
