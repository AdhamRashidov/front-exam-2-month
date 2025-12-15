import React from "react";
import { useNavigate } from "react-router-dom";
import type { ColumnDef } from "@tanstack/react-table";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { useStudentList } from "../service/query/useStudentList";
import { StudentTable } from "../components/studentTable";

type StudentDatas = {
  count: number;
  name: string;
  id?: string;
  email: string;
  group: string | null;
  isActive?: boolean;
};

export const Students = () => {
  const { data, isLoading } = useStudentList();
  const navigate = useNavigate();

  const students = React.useMemo(() => {
    if (!Array.isArray(data?.data)) return [];

    return data.data.map((item, index) => ({
      id: item.id,
      count: index + 1,
      name: item.name,
      group: item.group?.name || "Guruhsiz vatan xoyini",
      email: item.email,
      grade: item.grade,
      behavior: item.behavior,
    }));
  }, [data]);

  const columns: ColumnDef<StudentDatas>[] = [
    {
      accessorKey: "count",
      header: "Count",
      cell: ({ row }) => (
        <div className="text-[18px] text-ring">{row.getValue("count")}</div>
      ),
    },
    {
      accessorKey: "name",
      header: "Name",
	  },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      accessorKey: "group",
      header: "Group",
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        return (
          <Button
            size={"sm"}
            variant={"link"}
            onClick={() => navigate(`/app/teacher/students/${row.original.id}`)}
          >
            Detail
          </Button>
        );
      },
    },
  ];
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">
          Mening studentlarim
        </h1>
        <p className="text-muted-foreground mt-2">
          Sizning qanotingiz ostidagi barcha studentlar
        </p>
      </div>
      {isLoading ? (
        <Spinner />
      ) : (
        <StudentTable columns={columns} data={students} />
      )}
    </div>
  );
};
