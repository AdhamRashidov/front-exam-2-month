import { Home } from "@/pages/teacher/home/home";
import { Group } from "@/pages/teacher/groups/group"
import { Students } from "@/pages/teacher/students/students";
import { Settings } from "@/pages/teacher/settings/settings";
import { GroupDetail } from "@/pages/teacher/groups/group-detail";
import { Inbox } from "@/pages/teacher/inbox/inbox";
import { StudentDetail } from "@/pages/teacher/students/student-detail";

export default [
	{
		path: "teacher",
		page: "",
	},
	{
		path: "home",
		page: Home,
	},
	{
		path: "group",
		page: Group,
	},
	{
		path: "students",
		page: Students,
	},
	{
		path: "settings",
		page: Settings,
	},
	{
		path: "inbox",
		page: Inbox,
	},
	{
		path: "group/:id",
		page: GroupDetail,
	},
	{
		path: "students/:id",
		page: StudentDetail,
	}
];
