import { List, ListItemButton, ListItemText } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const menuItems = [
  { text: "Dashboard", path: "/" },
  { text: "Users", path: "/users" },
  { text: "Products", path: "/products" },
];

export default function SideBar() {
  const location = useLocation();

  return (
    <List>
      {menuItems.map((item) => (
        <ListItemButton
          key={item.text}
          component={Link}
          to={item.path}
          selected={location.pathname === item.path}
        >
          <ListItemText primary={item.text} />
        </ListItemButton>
      ))}
    </List>
  );
}
