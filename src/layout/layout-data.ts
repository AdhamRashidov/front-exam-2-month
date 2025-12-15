import { Home, Search, Settings, Camera, Group, Users, User } from "lucide-react";

export const links = {
	admin: [
		{
			title: "Home",
			url: "/app/admin",
			icon: Home,
		},
		{
			title: "Teachers",
			url: "/app/admin/teachers",
			icon: Users,
		},
		{
			title: "Groups",
			url: "/app/admin/groups",
			icon: Group,
		},
		{
			title: "Search",
			url: "#",
			icon: Search,
		},
		{
			title: "Settings",
			url: "#",
			icon: Settings,
		},
	],
	teacher: [
		{
			title: "Home",
			url: "/app/teacher/home",
			icon: Home,
		},
		{
			title: "Inbox",
			url: "/app/teacher/inbox",
			icon: Camera,
		},
		{
			title: "Group",
			url: "/app/teacher/group",
			icon: Group,
		},
		{
			title: "Students",
			url: "/app/teacher/students",
			icon: User,
		},
		{
			title: "Settings",
			url: "/app/teacher/settings",
			icon: Settings,
		}
	],
};
