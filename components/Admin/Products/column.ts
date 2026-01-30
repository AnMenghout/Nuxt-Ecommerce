import { h } from "vue";
import type { ColumnDef } from "@tanstack/vue-table";
import ActionMenu from "./CellAction.vue";
import ColorValue from "../Color/Value.vue";

export interface Product {
  id: string;
  name: string;
  price: string;
  size: string;
  category: string;
  color: string;
  isFeatured: boolean;
  isArchived: boolean;
  createdAt: string;
}

export const columns: ColumnDef<Product>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "isArchived",
    header: "Archived",
  },
  {
    accessorKey: "isFeatured",
    header: "Featured",
  },

  {
    accessorKey: "price",
    header: "Price",
  },
  {
    accessorKey: "category",
    header: "Category",
  },
  {
    accessorKey: "size",
    header: "Size",
  },
  {
    accessorKey: "color",
    header: "Color",
    cell: ({ row }) => {
      return h(ColorValue, {
        colorCode: row.original.color,
      });
    },
  },
  {
    accessorKey: "createdAt",
    header: "Created At",
  },
  {
    id: "action",
    enableHiding: false,

    cell: ({ row }) => {
      const product = row.original;
      return h(
        "div",
        { class: "relative" },
        h(ActionMenu, {
          product,
        }),
      );
    },
  },
];
