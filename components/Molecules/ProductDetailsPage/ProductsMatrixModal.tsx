import { useState, useRef, useEffect } from "react";
import {
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useProductConfigurator } from "@/context/ProductConfiguratorContext";
import {
  buildAvailability,
  getAllLabels,
  getAllowedValues,
  getWeightForMatrixCell,
} from "@/utils/variantEngine";

export const ProductsMatrixModal = () => {
  const { groups, selected, setValue } = useProductConfigurator();

  const [hoverRow, setHoverRow] = useState<string | null>(null);
  const [hoverCol, setHoverCol] = useState<string | null>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const firstRowRef = useRef<HTMLTableRowElement>(null);

  useEffect(() => {
    if (!firstRowRef.current) return;

    const updateHeight = () => {
      if (firstRowRef.current) {
        setHeaderHeight(firstRowRef.current.getBoundingClientRect().height);
      }
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(firstRowRef.current);

    return () => observer.disconnect();
  }, []);

  if (!groups.length) return null;

  const labels = getAllLabels(groups);

  if (labels.length < 1) return null;

  const isSingleDimension = labels.length === 1;
  const verticalLabel = labels[0];
  const horizontalLabel = isSingleDimension ? null : labels[1];

  const rows = getAllowedValues(groups, {}, verticalLabel);
  const cols = horizontalLabel
    ? getAllowedValues(groups, {}, horizontalLabel)
    : [];

  if (!rows.length) return null;
  if (!isSingleDimension && !cols.length) return null;

  const availability = isSingleDimension
    ? new Set(rows.map((r) => `${r}|single`))
    : buildAvailability(groups, verticalLabel, horizontalLabel!);

  const dotIndicator = (
    <span
      aria-hidden="true"
      className="inline-block h-2 w-2 rounded-full bg-current"
    />
  );

  return (
    <DialogContent
      className="p-0 overflow-hidden xl:w-fit max-w-7xl sm:max-w-[80%] xl:max-w-[60%] max-h-[80vh] xl:max-h-[95vh] flex flex-col"
      data-lenis-prevent
    >
      <DialogHeader className="px-6 pt-6 gap-0 !pb-0 flex-shrink-0">
        <DialogTitle className="text-lg font-semibold">
          Full Products Matrix
        </DialogTitle>
        <p>
          Click on the dot to see available lengths and add items to your list.
        </p>
      </DialogHeader>

      <div
        className="mx-6 mb-6 flex-1 min-h-0 overflow-auto !rounded-[12px] border border-gray-300 shadow-sm relative"
        data-lenis-prevent
      >
        <table className="min-w-full w-max border-separate border-spacing-0 table-fixed overflow-hidden">
          <thead>
            {isSingleDimension ? (
              <tr>
                <th className="sticky top-0 left-0 z-50 w-fit whitespace-nowrap bg-gray-50 px-3 py-3 text-[11px] text-left font-bold border-b border-r border-gray-200">
                  {verticalLabel}
                </th>
              </tr>
            ) : (
              <>
                <tr className="bg-gray-50" ref={firstRowRef}>
                  <th className="sticky top-0 left-0 z-50 w-fit whitespace-nowrap bg-gray-50 px-3 py-3 text-[11px] text-left font-bold border-b border-r border-gray-200 shadow-[2px_2px_5px_-2px_rgba(0,0,0,0.1)]">
                    {verticalLabel}
                  </th>
                  <th
                    colSpan={cols.length}
                    className="sticky top-0 z-40 bg-gray-50 px-4 py-2 text-[11px] text-center font-bold border-b border-gray-200 shadow-[0_2px_5px_-2px_rgba(0,0,0,0.1)]"
                  >
                    {horizontalLabel}
                  </th>
                </tr>

                <tr className="bg-gray-50">
                  <th
                    style={{ top: `${headerHeight}px` }}
                    className="sticky left-0 z-40 w-fit bg-gray-50 px-2 py-1 border-r border-b border-gray-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]"
                  />
                  {cols.map((c, idx) => (
                    <th
                      key={c}
                      style={{ top: `${headerHeight}px` }}
                      className={`
                        sticky z-30
                        w-[52px] min-w-[52px]  whitespace-nowrap px-2 py-1 text-[11px] text-center font-bold border-b
                        border-gray-200 shadow-[0_2px_5px_-2px_rgba(0,0,0,0.1)]
                        ${idx !== cols.length - 1 ? "border-r" : ""}
                        ${hoverCol === c ? "bg-gray-200" : "bg-gray-50"}
                      `}
                    >
                      {c.replace("x", " × ")}
                    </th>
                  ))}
                </tr>
              </>
            )}
          </thead>

          <tbody>
            {isSingleDimension
              ? rows.map((r) => {
                  const isAvailable = availability.has(`${r}|single`);
                  const isSelected = selected[verticalLabel] === r;

                  if (!isAvailable) {
                    return (
                      <tr key={r}>
                        <td className="sticky left-0 z-20 w-fit whitespace-nowrap px-3 py-1.5 text-center border-b border-r border-gray-300 text-gray-400 bg-gray-50 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                          {r.replace("x", " × ")} -
                        </td>
                      </tr>
                    );
                  }

                  const weight = getWeightForMatrixCell(groups, {
                    ...selected,
                    [verticalLabel]: r,
                  });

                  return (
                    <DialogClose asChild key={r}>
                      <tr>
                        <td
                          onClick={() => {
                            setValue(verticalLabel, r);
                          }}
                          className={`
                            sticky left-0 z-20
                            group
                            h-[30px] min-h-[30px]
                            w-fit whitespace-nowrap px-3 py-1.5
                            text-[11px]
                            border-b border-r
                            border-gray-300
                            cursor-pointer
                            select-none
                            transition
                            shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]
                            ${
                              isSelected
                                ? "bg-[#791416] text-white"
                                : "bg-white hover:bg-[#b62729] text-green-700 hover:text-white"
                            }
                          `}
                        >
                          <span className="mr-2 inline-flex items-center justify-center">
                            {dotIndicator}
                          </span>
                          {r.replace("x", " × ")}
                          {weight != null && (
                            <span
                              className="
                                pointer-events-none
                                absolute
                                bottom-full
                                left-1/2
                                -translate-x-1/2
                                mb-1
                                whitespace-nowrap
                                rounded
                                bg-black
                                px-1
                                py-1
                                text-[11px]
                                text-white
                                opacity-0
                                transition
                                group-hover:opacity-100
                                z-50
                              "
                            >
                              {weight.toFixed(2)} kg / m
                            </span>
                          )}
                        </td>
                      </tr>
                    </DialogClose>
                  );
                })
              : rows.map((r) => (
                  <tr key={r}>
                    <td
                      className={`
                        sticky left-0 z-20 bg-white
                        w-fit whitespace-nowrap pl-2.5 pr-3 py-0.5 text-[11px] border-b border-r border-gray-300
                        shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]
                        ${hoverRow === r ? "bg-gray-100" : ""}
                      `}
                    >
                      {r.replace("x", " × ")}
                    </td>

                    {cols.map((c, idx) => {
                      const isAvailable = availability.has(`${r}|${c}`);
                      const isSelected =
                        horizontalLabel &&
                        selected[verticalLabel] === r &&
                        selected[horizontalLabel] === c;

                      const isHoverBand = hoverRow === r || hoverCol === c;

                      if (!isAvailable) {
                        return (
                          <td
                            key={c}
                            className={`
                              w-[52px] min-w-[52px] max-w-[52px] px-1 py-0.5 text-center border-b border-gray-300 text-gray-400
                              ${idx !== cols.length - 1 ? "border-r" : ""}
                              ${isHoverBand ? "bg-gray-200" : "bg-gray-50"}
                            `}
                          >
                            -
                          </td>
                        );
                      }

                      const weight = getWeightForMatrixCell(groups, {
                        ...selected,
                        [verticalLabel]: r,
                        ...(horizontalLabel && { [horizontalLabel]: c }),
                      });

                      return (
                        <DialogClose asChild key={c}>
                          <td
                            onMouseEnter={() => {
                              setHoverRow(r);
                              setHoverCol(c);
                            }}
                            onMouseLeave={() => {
                              setHoverRow(null);
                              setHoverCol(null);
                            }}
                            onClick={() => {
                              setValue(verticalLabel, r);
                              if (horizontalLabel) {
                                setValue(horizontalLabel, c);
                              }
                            }}
                            className={`
                              relative
                              group
                              w-[52px] min-w-[52px] max-w-[52px]
                              px-1 py-0
                              text-center
                              hover:bg-black
                              border-b
                              border-gray-300
                              ${idx !== cols.length - 1 ? "border-r" : ""}
                              cursor-pointer
                              select-none
                              transition
                              ${
                                isSelected
                                  ? "bg-[#791416] text-white"
                                  : isHoverBand
                                    ? "bg-gray-200 text-green-700"
                                    : "bg-white hover:bg-[#b62729] text-green-700 hover:text-white"
                              }
                            `}
                          >
                            <span className="inline-flex items-center justify-center">
                              {dotIndicator}
                            </span>
                            {weight != null && (
                              <span
                                className="
                                  pointer-events-none
                                  absolute
                                  bottom-full
                                  left-1/2
                                  -translate-x-1/2
                                  mb-1
                                  whitespace-nowrap
                                  rounded
                                  bg-black
                                  px-1
                                  py-1
                                  text-[11px]
                                  text-white
                                  opacity-0
                                  transition
                                  group-hover:opacity-100
                                  z-50
                                "
                              >
                                {weight.toFixed(2)} kg / m
                              </span>
                            )}
                          </td>
                        </DialogClose>
                      );
                    })}
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </DialogContent>
  );
};
