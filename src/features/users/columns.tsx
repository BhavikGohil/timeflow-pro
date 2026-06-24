import { ColumnDef } from "@tanstack/react-table";
import { User } from "./types/user.type";
import { UserRowActions } from "./components/user-row-actions";

interface ColumnsProps {
  onEdit: (user: User) => void;

  onDelete: (user: User) => void;
  onView: (user: User) => void;
}

export const columns = ({
  onEdit,
  onDelete,
  onView,
}: ColumnsProps): ColumnDef<User>[] => [
  {
    accessorKey: "employeeCode",

    header: "Employee Code",
  },

  {
    accessorKey: "firstName",

    header: "First Name",
  },

  {
    accessorKey: "lastName",

    header: "Last Name",
  },

  {
    accessorKey: "email",

    header: "Email",
  },

  {
    accessorKey: "designation",

    header: "Designation",
  },

  {
    accessorKey: "role",

    header: "Role",
  },

  {
    accessorKey: "status",

    header: "Status",
  },

  {
    id: "actions",

    header: "Actions",

    cell: ({ row }) => {
      const user = row.original;
      return (
        <>
          <UserRowActions
            user={user}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
          />
        </>
      );
    },
  },
];
