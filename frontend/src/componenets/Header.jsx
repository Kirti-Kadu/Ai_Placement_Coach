import React, { useState } from "react";
import {
  Flex,
  Button,
  Text,
  Box,
  Icon,
  IconButton,
  VStack,
  Divider,
} from "@chakra-ui/react";

import {
  FiBookOpen,
  FiCpu,
  FiUser,
  FiLogOut,
  FiLogIn,
  FiUserPlus,
  FiMenu,
  FiX,
  FiGrid,
  FiHome,
} from "react-icons/fi";

import { Link } from "react-router-dom";

const Header = () => {
  const token = localStorage.getItem("token");
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <Box
      position="sticky"
      top="0"
      zIndex="1000"
      w="100%"
      bg="white"
      borderBottom="1px solid"
      borderColor="gray.100"
      boxShadow="0 2px 10px rgba(0,0,0,0.04)"
    >
      {/* ================= DESKTOP / MAIN HEADER ================= */}

      <Flex
        h={{ base: "70px", md: "76px" }}
        px={{ base: 4, sm: 6, lg: 10 }}
        align="center"
        justify="space-between"
        w="100%"
      >
        {/* ================= LOGO ================= */}

        <Flex
          align="center"
          gap={3}
          flexShrink={0}
          as={Link}
          to={token ? "/dashboard" : "/"}
        >
          <Flex
            w={{ base: "40px", md: "44px" }}
            h={{ base: "40px", md: "44px" }}
            bgGradient="linear(to-br, #4F46E5, #7C3AED)"
            borderRadius="14px"
            justify="center"
            align="center"
            boxShadow="0 6px 15px rgba(79,70,229,0.25)"
          >
            <Icon
              as={FiCpu}
              color="white"
              boxSize={{ base: 5, md: 6 }}
            />
          </Flex>

          <Box>
            <Text
              fontWeight="800"
              fontSize={{ base: "md", md: "xl" }}
              lineHeight="1"
              bgGradient="linear(to-r, #4F46E5, #7C3AED)"
              bgClip="text"
              letterSpacing="-0.3px"
            >
              AI Placement Coach
            </Text>

            <Text
              display={{ base: "none", sm: "block" }}
              mt={1}
              fontSize="10px"
              color="gray.500"
              letterSpacing="0.3px"
            >
              Learn • Practice • Get Placed
            </Text>
          </Box>
        </Flex>

        {/* ================= DESKTOP NAVIGATION ================= */}

        <Flex
          display={{ base: "none", lg: "flex" }}
          align="center"
          gap={1}
        >
          {token ? (
            <>
              <Button
                as={Link}
                to="/dashboard"
                variant="ghost"
                leftIcon={<FiGrid />}
                borderRadius="10px"
                color="gray.700"
                fontWeight="600"
                _hover={{
                  bg: "#EEF2FF",
                  color: "#4F46E5",
                }}
              >
                Dashboard
              </Button>

              <Button
                as={Link}
                to="/subjects"
                variant="ghost"
                leftIcon={<FiBookOpen />}
                borderRadius="10px"
                color="gray.700"
                fontWeight="600"
                _hover={{
                  bg: "#EEF2FF",
                  color: "#4F46E5",
                }}
              >
                Subjects
              </Button>

              <Button
                as={Link}
                to="/roadmap"
                variant="ghost"
                leftIcon={<FiCpu />}
                borderRadius="10px"
                color="gray.700"
                fontWeight="600"
                _hover={{
                  bg: "#EEF2FF",
                  color: "#4F46E5",
                }}
              >
                AI Roadmap
              </Button>

              <Button
                as={Link}
                to="/interview"
                variant="ghost"
                leftIcon={<FiCpu />}
                borderRadius="10px"
                color="gray.700"
                fontWeight="600"
                _hover={{
                  bg: "#EEF2FF",
                  color: "#4F46E5",
                }}
              >
                AI Interview
              </Button>

              <Button
                as={Link}
                to="/profile"
                variant="ghost"
                leftIcon={<FiUser />}
                borderRadius="10px"
                color="gray.700"
                fontWeight="600"
                _hover={{
                  bg: "#EEF2FF",
                  color: "#4F46E5",
                }}
              >
                Profile
              </Button>

              <Button
                as={Link}
                to="/logout"
                ml={2}
                bg="#4F46E5"
                color="white"
                leftIcon={<FiLogOut />}
                borderRadius="11px"
                fontWeight="600"
                px={5}
                boxShadow="0 4px 12px rgba(79,70,229,0.2)"
                _hover={{
                  bg: "#4338CA",
                  transform: "translateY(-1px)",
                  boxShadow:
                    "0 6px 16px rgba(79,70,229,0.28)",
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                as={Link}
                to="/"
                variant="ghost"
                leftIcon={<FiHome />}
                borderRadius="10px"
                color="gray.700"
                fontWeight="600"
                _hover={{
                  bg: "#EEF2FF",
                  color: "#4F46E5",
                }}
              >
                Home
              </Button>

              <Button
                as={Link}
                to="/login"
                variant="ghost"
                leftIcon={<FiLogIn />}
                borderRadius="10px"
                color="gray.700"
                fontWeight="600"
                _hover={{
                  bg: "#EEF2FF",
                  color: "#4F46E5",
                }}
              >
                Login
              </Button>

              <Button
                as={Link}
                to="/register"
                ml={2}
                bg="#4F46E5"
                color="white"
                leftIcon={<FiUserPlus />}
                borderRadius="11px"
                fontWeight="600"
                px={5}
                boxShadow="0 4px 12px rgba(79,70,229,0.2)"
                _hover={{
                  bg: "#4338CA",
                  transform: "translateY(-1px)",
                  boxShadow:
                    "0 6px 16px rgba(79,70,229,0.28)",
                }}
              >
                Register
              </Button>
            </>
          )}
        </Flex>

        {/* ================= MOBILE MENU BUTTON ================= */}

        <IconButton
          display={{ base: "flex", lg: "none" }}
          aria-label={
            isOpen ? "Close menu" : "Open menu"
          }
          icon={
            isOpen ? (
              <FiX size={22} />
            ) : (
              <FiMenu size={22} />
            )
          }
          variant="ghost"
          borderRadius="10px"
          color="gray.700"
          onClick={() => setIsOpen(!isOpen)}
          _hover={{
            bg: "#EEF2FF",
            color: "#4F46E5",
          }}
        />
      </Flex>

      {/* ================= MOBILE NAVIGATION ================= */}

      {isOpen && (
        <Box
          display={{ base: "block", lg: "none" }}
          px={4}
          pb={4}
          bg="white"
          borderTop="1px solid"
          borderColor="gray.100"
        >
          <Flex
            direction="column"
            gap={2}
            pt={3}
          >
            {token ? (
              <>
                <Button
                  as={Link}
                  to="/dashboard"
                  justifyContent="flex-start"
                  leftIcon={<FiGrid />}
                  variant="ghost"
                  borderRadius="10px"
                  onClick={closeMenu}
                >
                  Dashboard
                </Button>

                <Button
                  as={Link}
                  to="/subjects"
                  justifyContent="flex-start"
                  leftIcon={<FiBookOpen />}
                  variant="ghost"
                  borderRadius="10px"
                  onClick={closeMenu}
                >
                  Subjects
                </Button>

                <Button
                  as={Link}
                  to="/roadmap"
                  justifyContent="flex-start"
                  leftIcon={<FiCpu />}
                  variant="ghost"
                  borderRadius="10px"
                  onClick={closeMenu}
                >
                  AI Roadmap
                </Button>

                <Button
                  as={Link}
                  to="/interview"
                  justifyContent="flex-start"
                  leftIcon={<FiCpu />}
                  variant="ghost"
                  borderRadius="10px"
                  onClick={closeMenu}
                >
                  AI Interview
                </Button>

                <Button
                  as={Link}
                  to="/profile"
                  justifyContent="flex-start"
                  leftIcon={<FiUser />}
                  variant="ghost"
                  borderRadius="10px"
                  onClick={closeMenu}
                >
                  Profile
                </Button>

                <Divider my={2} />

                <Button
                  as={Link}
                  to="/logout"
                  justifyContent="flex-start"
                  leftIcon={<FiLogOut />}
                  bg="#4F46E5"
                  color="white"
                  borderRadius="10px"
                  onClick={closeMenu}
                  _hover={{
                    bg: "#4338CA",
                  }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  as={Link}
                  to="/"
                  justifyContent="flex-start"
                  leftIcon={<FiHome />}
                  variant="ghost"
                  borderRadius="10px"
                  onClick={closeMenu}
                >
                  Home
                </Button>

                <Button
                  as={Link}
                  to="/login"
                  justifyContent="flex-start"
                  leftIcon={<FiLogIn />}
                  variant="ghost"
                  borderRadius="10px"
                  onClick={closeMenu}
                >
                  Login
                </Button>

                <Button
                  as={Link}
                  to="/register"
                  justifyContent="flex-start"
                  leftIcon={<FiUserPlus />}
                  bg="#4F46E5"
                  color="white"
                  borderRadius="10px"
                  onClick={closeMenu}
                  _hover={{
                    bg: "#4338CA",
                  }}
                >
                  Register
                </Button>
              </>
            )}
          </Flex>
        </Box>
      )}
    </Box>
  );
};

export default Header;