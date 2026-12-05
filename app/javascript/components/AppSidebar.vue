<script setup lang="ts">
import { Link, usePage } from "@inertiajs/vue3"
import { BookOpen, Folder, LayoutGrid } from "lucide-vue-next"
import { computed } from "vue"

import NavFooter from "@/components/NavFooter.vue"
import NavMain from "@/components/NavMain.vue"
import NavUser from "@/components/NavUser.vue"
import TeamSwitcher from "@/components/TeamSwitcher.vue"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { dashboardRoute } from "@/lib/dashboard-route"
import { type NavItem } from "@/types"

import AppLogo from "./AppLogo.vue"

const page = usePage()
const dashboardUrl = computed(() => dashboardRoute(page.props.current_team).url)

const mainNavItems = computed<NavItem[]>(() => [
  {
    title: "Dashboard",
    href: dashboardUrl.value,
    icon: LayoutGrid,
  },
])

const footerNavItems: NavItem[] = [
  {
    title: "Github Repo",
    href: "https://github.com/inertia-rails/vue-starter-kit",
    icon: Folder,
  },
  {
    title: "Documentation",
    href: "https://inertia-rails.dev",
    icon: BookOpen,
  },
]
</script>

<template>
  <Sidebar collapsible="icon" variant="inset">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" as-child>
            <Link :href="dashboardUrl">
              <AppLogo />
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
      <SidebarMenu>
        <SidebarMenuItem>
          <TeamSwitcher />
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>

    <SidebarContent>
      <NavMain :items="mainNavItems" />
    </SidebarContent>

    <SidebarFooter>
      <NavFooter :items="footerNavItems" />
      <NavUser />
    </SidebarFooter>
  </Sidebar>
  <slot />
</template>
