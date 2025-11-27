import { NavLink } from "react-router-dom";
import { Flex } from "@mantine/core";

const Header = () => {
  return (
    <Flex
      component="header"
      align="center"
      justify="space-between"
      px="lg"
      py="md"
      bg="gray.1"
      style={{
        borderBottom: "1px solid #ddd",
      }}
    >
      <h3 style={{ margin: 0 }}>Logo</h3>

      <nav>
        <Flex gap="lg" align="center">
          <NavLink
            to="/"
            style={({ isActive }) => ({
              textDecoration: "none",
              color: isActive ? "#1c7ed6" : "#000",
              fontWeight: isActive ? "600" : "400",
            })}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            style={({ isActive }) => ({
              textDecoration: "none",
              color: isActive ? "#1c7ed6" : "#000",
              fontWeight: isActive ? "600" : "400",
            })}
          >
            About
          </NavLink>
        </Flex>
      </nav>
    </Flex>
  );
};

export default Header;
