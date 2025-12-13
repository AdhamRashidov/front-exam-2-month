import React from "react";
import { useTeacherGroupList } from "../components/useTeacherGrouplist";
import type { ColumnDef } from "@tanstack/react-table";
import { TeacherTable } from "../../admin/components/table";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

type Groups = {
  count: number;
//   studentCount: any;
  name: string;
  id?: string;
  isActive: "Active" | "Blocked";
  startTime: string;
  endTime: string;
  durationInMonths: string;
  teacherName: string;
  teacherAvatarUrl: string;
};

export const Group = () => {
  const { data, isLoading } = useTeacherGroupList();

  const columns: ColumnDef<Groups>[] = [
    {
      accessorKey: "count",
      header: "№",
    },
    // {
    //   accessorKey: "studentCount",
    //   header: "Talabalar soni",
    // },
    {
      accessorKey: "name",
      header: "Guruh nomi",
    },
    {
      accessorKey: "startTime",
      header: "Boshlanish vaqti",
    },
    {
      accessorKey: "endTime",
      header: "Tugash vaqti",
    },
    {
      accessorKey: "durationInMonths",
      header: "Davomiyligi (oy)",
    },
    {
      accessorKey: "isActive",
      header: "Status",
      cell: ({ row }) => {
        const status = row.original.isActive;
        return (
          <span
            className={`px-2 py-1 rounded-full text-xs font-semibold ${
              status === "Active"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {status}
          </span>
        );
      },
    },
    {
      header: "Amallar",
      cell: ({ row }) => {
        return (
          <Link to={`/app/teacher/group/${row.original.id}`}>
            <Button size={"sm"} variant={"outline"}>
              Ko'rish
            </Button>
          </Link>
        );
      },
    },
  ];

  const group: Groups[] = React.useMemo(() => {
    if (!Array.isArray(data?.data)) return [];
    return data.data.map((item, index) => ({
      count: index + 1,
      id: item.id,
    //   studentCount: item.students,
      isActive: item.isActive ? "Active" : "Blocked",
      name: item.name,
      teacherName: item?.teacher?.name || "Noma'lum",
      teacherAvatarUrl: item?.teacher?.avatarUrl || "",
      startTime: item?.startTime || "Belgilanmagan",
      endTime: item?.endTime || "Belgilanmagan",
      durationInMonths: `${item?.durationInMonths || "0"}`,
    }));
  }, [data]); 
  return (
    <div className="p-6 ">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">
          Mening guruhlarim
        </h1>
        <p className="text-muted-foreground mt-2">
          Sizga biriktirilgan barcha guruhlar
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Spinner />
        </div>
      ) : group.length === 0 ? (
        <div className="text-center py-12 bg-muted/50 rounded-lg">
          <p className="text-xl text-muted-foreground">
            Sizga hali guruh biriktirilmagan
          </p>
        </div>
      ) : (
        <TeacherTable columns={columns} data={group} />
      )}
    </div>
  );
};
