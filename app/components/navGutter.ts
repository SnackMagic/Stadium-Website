/* Side padding shared by the nav bar and the mega-menus, so menu content and
   rails line up with the logo and the "Talk to sales" button. */
export const NAV_GUTTER =
  "px-[max(var(--spacing-section-x-md),calc((100%_-_var(--container-content))/2))]";

/* Width of the grey sidebar, the same in every mega-menu. */
export const MENU_RAIL_WIDTH = "w-[18.75rem]";

/* The grey behind the sidebars. The header draws it once over the drawer's full
   height, so it never stops short while the drawer changes height. */
export const MENU_RAIL_BACKDROP =
  "pointer-events-none absolute inset-y-0 right-[max(var(--spacing-section-x-md),calc((100%_-_var(--container-content))/2))] bg-[#f2f2f2] " +
  MENU_RAIL_WIDTH;
