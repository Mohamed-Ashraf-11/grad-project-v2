"use client"
import { ColumnDef } from "@antstack/react-table"
import { ArrowUpDown, MoreHorizontal } from "lucide-react"
import { Course } from "@/prisma/client"
import { Button } from "@/components/ui/button"

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@components/ui/dropdown-menu"

export const columns: ColumnDef<Course>[] = [
    {
        accessorKey: "title",
        header: ({ column }) => {

            return (
                <Button
                    variant="ghost"
                    onClick={() => (column.toggleSorting
                        () === "asc")}
                >
                    Price
                    <ArrowUpDown className="ml-2 h-4
                    w-4"/>
                </Button>
            )
        }
           header: ({ column }) => {

            return (
                <Button
                    variant="ghost"
                    onClick={() => (column.toggleSorting
                        () === "asc")}
                >
                    Published
                    <ArrowUpDown className="ml-2 h-4
                    w-4"/>
                </Button>
            )
        },
    },
    cell:({row})=>{
        
    }
        {
        id: "actions",
        cell: ({ row }) => {
            const { id } = row.original;

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-4 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal  className="h-4 w-4"/>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                    <Link>
                    <DropownMenuItem>
                        <pencil className="h-4 w-4 mr-2"/>
                        Edit
                    </DropownMenuItem>
                    </Link>
                    </DropdownMenuContent>
                </DropdownMenu>F
        }
    },
]