import { sidebarOptions } from "@/utils/mockData";
import React, { useEffect, useState } from "react";
import logo from "../../assets/doviesLogo.png";
import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Header from "./Header";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { RxCross2 } from "react-icons/rx";
import { ROUTES } from "@/utils/constants";

const Layout = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [collapsed, setCollapsed] = React.useState(false);
  const [toggled, setToggled] = React.useState(false);
  const [broken, setBroken] = React.useState(false);
  const [openSubMenu, setOpenSubMenu] = React.useState(null);
  const [openTooltip, setOpenTooltip] = useState(null); // null or label

  useEffect(() => {
    const getActiveRoute = sidebarOptions?.find((item) => {
      return item?.children?.some((el) =>
        pathname?.toLowerCase()?.startsWith(el.link?.toLowerCase())
      );
    });

    setOpenSubMenu(getActiveRoute?.label || null);
  }, [pathname, sidebarOptions]);

  const menuItemStyles = {
    root: {
      fontSize: "14px",
      fontWeight: 700,
    },

    SubMenuExpandIcon: {
      color: "#7c8095", // default color
      marginTop: "-3px",
      "& span": {
        width: "6px",
        height: "6px",
      },
    },

    subMenuContent: () => ({
      marginLeft: "36px",
    }),

    button: ({ level, open, active }) => ({
      "& .ps-menu-icon div svg": {
        color: "#2b345f",
        fontSize: "21px",
      },
      "& .ps-submenu-expand-icon": {
        color: open || active ? "#fa626b" : undefined,
      },

      "& .ps-menu-icon": {
        width: "40px",
      },

      ...(level === 0 && {
        "&:hover": {
          color: "#fa626b",
          background: "white",
          "& .ps-submenu-expand-icon": {
            color: "#fa626b",
          },
          "& .ps-menu-icon": {
            boxShadow: "0 0 20px rgba(253, 99, 107, .3)", // red shadow
            transition: "box-shadow 0.3s ease",
          },
          "& .ps-menu-icon div i": {
            color: "#fa626b",
          },
          "& .ps-menu-icon div svg": {
            color: "#fa626b",
          },
          "& .ps-menu-label": {
            marginLeft: "4px",
            transition: "color 0.3s ease, margin-left 0.3s ease",
          },
        },
      }),

      ...(level === 0 &&
        active && {
          color: "#fa626b",
          "& .ps-menu-icon div svg": {
            color: "#fa626b",
            fontSize: "21px",
          },
          "& .ps-menu-icon": {
            boxShadow: "0 0 20px rgba(253, 99, 107, .3)", // red shadow
            width: "40px",
          },
        }),

      ...(level === 0 &&
        open && {
          "& .ps-menu-icon div svg": {
            color: "#fa626b",
            fontSize: "21px",
          },
          "& .ps-menu-icon div i": {
            color: "#fa626b",
          },
          "& .ps-menu-label": {
            color: open ? "#fa626b" : undefined,
          },
          "& .ps-menu-icon": {
            boxShadow: "0 0 20px rgba(253, 99, 107, .3)", // red shadow
            width: "40px",
          },
        }),

      ...(level > 0 && {
        height: "40px",
        fontSize: "13px",
        "& .ps-menu-label": {
          transition: "margin 0.2s ease",
        },
        "&:hover": {
          "& .ps-menu-label": {
            marginLeft: "-4px",
          },
          backgroundColor: "white",
        },
        "&:hover::before": {
          content: '""',
          position: "absolute",
          left: 18,
          top: "50%",
          transform: "translateY(-50%)",
          width: "6px",
          height: "6px",
          backgroundColor: "#fa626b",
          borderRadius: "50%",
        },
        ...(active && {
          color: "#fa626b",
        }),
      }),
    }),

    label: ({ open, level, label }) => ({}),
  };

  const renderMenuItems = (items) =>
    items.map((item, idx) => {
      if (item.children) {
        var activePath = item.children?.some((val) => val.link == pathname);
      } else {
        var activePath = items?.some((val) => val.link == pathname);
      }

      if (item.children) {
        return (
          <SubMenu
            key={idx}
            label={<span title={item.label}>{item.label}</span>}
            active={activePath}
            suffix={item.suffix}
            icon={
              <div
                className="rounded-[4px] h-[40px] w-[40px] flex justify-center items-center text-black bg-white"
                style={{ boxShadow: "0 0 10px rgba(0, 0, 0, 0.15)" }}
              >
                {item.icon}
              </div>
            }
            style={{
              gap: "10px",
              padding: "32px 18px",
              background: `${activePath ? "#f0f0f0" : ""}`,
            }}
            open={openSubMenu === item.label}
            onOpenChange={(isOpen) =>
              activePath == item.link
                ? setOpenSubMenu(null)
                : setOpenSubMenu(isOpen ? item.label : null)
            }
            className="font-comfortaa text-[#2b345f]"
            // onClick={() => navigate(item.link)}
          >
            <span>{renderMenuItems(item.children)}</span>
          </SubMenu>
        );
      }

      return (
        <MenuItem
          key={idx}
          suffix={item.suffix}
          disabled={item.disabled}
          active={item.link == pathname}
          icon={
            item.icon && (
              <div
                className="rounded-[4px] h-[40px] w-[40px] flex justify-center items-center text-black bg-white"
                style={{ boxShadow: "0 0 10px rgba(0, 0, 0, 0.15)" }}
              >
                {item.icon}
              </div>
            )
          }
          style={{
            gap: "10px",
            padding: `${ROUTES.DASHBOARD == item.link && "32px 18px"}`,
            display: "flex",
            background: `${
              ROUTES.DASHBOARD == pathname && activePath ? "#f0f0f0" : ""
            }`,
          }}
          className="font-comfortaa text-[#2b345f]"
          onClick={() => {
            navigate(item.link);
            // setToggled(false);
          }}
        >
          <span title={item.label}>{item.label}</span>
        </MenuItem>
      );
    });

  const renderCollapsedMenu = (items) =>
    items.map((item, idx) => {
      if (item.children) {
        var activePath = item.children?.some((val) =>
          pathname.startsWith(val.link)
        );
      } else {
        var activePath = items?.some((val) => val.link == pathname);
      }
      return (
        <TooltipProvider key={idx}>
          <Tooltip
            open={openTooltip === item.label}
            onOpenChange={(isOpen) => {
              setOpenTooltip(isOpen ? item.label : null);
            }}
          >
            <TooltipTrigger asChild>
              <div
                className={`p-2 cursor-pointer collapsedIcons ${
                  openTooltip === item.label || activePath
                    ? "active bg-[#f0f0f0]"
                    : ""
                }`}
                onClick={() => {
                  item.link == ROUTES.DASHBOARD && navigate(item.link);
                }}
              >
                <div className="rounded-[4px] h-[40px] w-[35px] flex justify-center items-center font-bold">
                  {item.icon}
                </div>
              </div>
            </TooltipTrigger>

            {item.children && (
              <TooltipContent
                side="right"
                align="start"
                className="w-[250px] p-0 bg-white border border-gray-200 rounded-none tooltipOptionContainer mb-[2px] font-muli"
              >
                <div className="text-sm font-medium mb-1 bg-[#fa626b] p-3 pl-5 uppercase h-[52px] items-center">
                  {item.label}
                </div>
                {item.children.map((subItem, subIdx) => (
                  <div
                    key={subIdx}
                    className={`text-[#2b345f] font-light cursor-pointer rounded text-sm p-2 pl-5 hoverTooltipOption ${
                      subItem.link == pathname ? "text-[red]" : ""
                    }`}
                    title={subItem.label}
                    onClick={() => {
                      navigate(subItem.link);
                      setOpenTooltip(null);
                    }}
                  >
                    <span>{subItem.label}</span>
                  </div>
                ))}
              </TooltipContent>
            )}
          </Tooltip>
        </TooltipProvider>
      );
    });

  return (
    <div style={{}} className="flex h-screen overflow-hidden">
      <Sidebar
        collapsed={collapsed}
        toggled={toggled}
        onBackdropClick={() => setToggled(false)}
        onBreakPoint={setBroken}
        breakPoint="md"
        backgroundColor="#fff"
        className={`${collapsed ? "!w-[55px] !min-w-[55px]" : ""}`}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <div
            style={{ padding: "0 16px", margin: "14px 0" }}
            className={`${collapsed ? "!px-[8px] !py-0" : ""}`}
          >
            <div className="flex items-center pt-[6px] text-[19px] text-[#464855] cursor-pointer font-comfortaa justify-between">
              <div
                className="flex items-center gap-2"
                onClick={() => navigate(ROUTES.DASHBOARD)}
              >
                <img src={logo} className="h-[36px] w-[36px] object-contain" />
                {!collapsed && (
                  <div>
                    <span className="font-bold text-[18px]">Dovies</span>{" "}
                    <small className="font-light">Fitness</small>
                  </div>
                )}
              </div>
              {broken && (
                <RxCross2 size={14} onClick={() => setToggled(!toggled)} />
              )}
            </div>
          </div>
          <div className="scrollable-menu overflow-y-auto flex-1 pb-2 hover:scrollbar-thin hover:scrollbar-thumb-gray-400">
            <Menu menuItemStyles={menuItemStyles}>
              {!collapsed
                ? renderMenuItems(sidebarOptions) // Full menu when expanded
                : renderCollapsedMenu(sidebarOptions)}
            </Menu>
          </div>
        </div>
      </Sidebar>

      <main className="w-full overflow-y-auto" id="scrollableFeed">
        <Header
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          toggled={toggled}
          setToggled={setToggled}
          broken={broken}
        />
        <div className="font-Comfortaa mb-5">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
