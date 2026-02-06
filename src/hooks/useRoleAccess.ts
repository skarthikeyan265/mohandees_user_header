import { useEffect, useState } from "react";
import { getRoleAccessApi } from "../api/roleApi";

export const useRoleAccess = (roleId: string) => {
  const [menus, setMenus] = useState<string[]>([]);

  useEffect(() => {
    if (!roleId) return;

    const fetchAccess = async () => {
      try {
        const res = await getRoleAccessApi(roleId);

        if (res.data.success) {
          const access = res.data.data;

          const dynamicMenus: string[] = [];

          Object.values(access.projectVisibility).forEach(
            (r: any) => {
              if (r.projectShow) dynamicMenus.push(r.role);
            }
          );

          Object.values(access.listVisibility).forEach(
            (r: any) => {
              if (r.listShow) dynamicMenus.push(`${r.role} List`);
            }
          );

          setMenus(dynamicMenus);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchAccess();
  }, [roleId]);

  return menus;
};
