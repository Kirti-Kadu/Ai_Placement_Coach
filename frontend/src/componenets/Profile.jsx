import {
  Flex,
  Box,
  Heading,
  Text,
  Spinner,
  Input,
  Button,
  Icon,
  SimpleGrid,
  Avatar,
  Badge,
  useToast,
} from "@chakra-ui/react";

import {
  FiUser,
  FiMail,
  FiBookOpen,
  FiCheckCircle,
  FiClock,
  FiTrendingUp,
  FiEdit,
  FiSave,
  FiX,
} from "react-icons/fi";

import { useEffect, useState } from "react";
import axios from "axios";
import { getConfig } from "../utils/config";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const toast = useToast();

const [loading, setLoading] = useState(false);

const [formData, setFormData] = useState({
  name: "",
  email: "",
});

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3008/api/profile",
        getConfig(),
      );

      setProfile(res.data);
      setFormData({
  name: res.data.user.name,
  email: res.data.user.email,
});
    } catch (error) {
      console.log(error);
    }
  };

  if (!profile) {
    return (
      <Flex
        h="70vh"
        justifyContent="center"
        alignItems="center"
        direction="column"
        gap="4"
      >
        <Spinner size="xl" />
        <Text>Loading Profile...</Text>
      </Flex>
    );
  }

  const handleUpdate = async () => {
  if (!formData.name || !formData.email) {
    toast({
      title: "Missing Fields",
      description: "Please fill all required fields.",
      status: "warning",
      duration: 3000,
      isClosable: true,
      position: "top-right",
    });
    return;
  }

  try {
    setLoading(true);

    await axios.put(
      "http://localhost:3008/api/profile",
      formData,
      getConfig()
    );

    await fetchProfile();

    setEditing(false);

    toast({
      title: "Profile Updated 🎉",
      description: "Your profile has been updated successfully.",
      status: "success",
      duration: 2500,
      isClosable: true,
      position: "top-right",
    });

  } catch (err) {

    console.log(err);

    toast({
      title: "Update Failed",
      description: "Unable to update your profile.",
      status: "error",
      duration: 3500,
      isClosable: true,
      position: "top-right",
    });

  } finally {
    setLoading(false);
  }
};

  const completion =
    profile.totalTasks === 0
      ? 0
      : Math.round(
          (profile.completedTasks / profile.totalTasks) * 100
        );

  return (
    
<Box
    bg="gray.50"
    minH="100vh"
    px={{
        base:5,
        md:10
    }}
    py={10}
>

<Flex
direction="column"
align="center"
>

{/* HERO */}

<Box
w="100%"
maxW="1000px"
bgGradient="linear(to-r,#4F46E5,#6366F1)"
color="white"
borderRadius="24px"
p={10}
boxShadow="xl"
mb={8}
>

<Flex
justify="space-between"
align="center"
wrap="wrap"
gap={8}
>

<Flex
align="center"
gap={6}
>

<Avatar
size="2xl"
name={profile.user.name}
/>

<Box>

<Heading>
{profile.user.name}
</Heading>

<Text mt={2}>
{profile.user.email}
</Text>

<Badge
mt={4}
colorScheme="whiteAlpha"
px={4}
py={2}
borderRadius="full"
>
Placement Ready 🚀
</Badge>

</Box>

</Flex>

</Flex>

</Box>

{/* STATS */}

<SimpleGrid
columns={{
base:1,
md:2,
lg:5
}}
spacing={6}
w="100%"
maxW="1000px"
mb={8}
>

<Box
bg="white"
p={6}
borderRadius="20px"
boxShadow="sm"
textAlign="center"
>

<Icon
as={FiBookOpen}
boxSize={7}
color="blue.500"
/>

<Text mt={3} color="gray.500">
Subjects
</Text>

<Heading>
{profile.totalSubjects}
</Heading>

</Box>

<Box
bg="white"
p={6}
borderRadius="20px"
boxShadow="sm"
textAlign="center"
>

<Icon
as={FiClock}
boxSize={7}
color="orange.500"
/>

<Text mt={3} color="gray.500">
Tasks
</Text>

<Heading>
{profile.totalTasks}
</Heading>

</Box>

<Box
bg="white"
p={6}
borderRadius="20px"
boxShadow="sm"
textAlign="center"
>

<Icon
as={FiCheckCircle}
boxSize={7}
color="green.500"
/>

<Text mt={3} color="gray.500">
Completed
</Text>

<Heading>
{profile.completedTasks}
</Heading>

</Box>

<Box
bg="white"
p={6}
borderRadius="20px"
boxShadow="sm"
textAlign="center"
>

<Icon
as={FiClock}
boxSize={7}
color="red.400"
/>

<Text mt={3} color="gray.500">
Pending
</Text>

<Heading>
{profile.pendingTasks}
</Heading>

</Box>

<Box
bg="white"
p={6}
borderRadius="20px"
boxShadow="sm"
textAlign="center"
>

<Icon
as={FiTrendingUp}
boxSize={7}
color="purple.500"
/>

<Text mt={3} color="gray.500">
Progress
</Text>

<Heading>
{completion}%
</Heading>

</Box>

</SimpleGrid>

{/* PROFILE CARD */}

<Box
bg="white"
w="100%"
maxW="1000px"
borderRadius="24px"
boxShadow="sm"
p={8}
>

<Heading
size="md"
mb={8}
>
Personal Information
</Heading>

<Flex
direction="column"
gap={6}
>

<Text fontWeight="600">
Full Name
</Text>

{editing ? (

<Input
value={formData.name}
onChange={(e)=>
setFormData({
...formData,
name:e.target.value,
})
}
/>

) : (

<Flex
align="center"
gap={3}
>

<Icon as={FiUser}/>

<Text>
{profile.user.name}
</Text>

</Flex>

)}

<Text fontWeight="600">
Email Address
</Text>

{editing ? (

<Input
value={formData.email}
onChange={(e)=>
setFormData({
...formData,
email:e.target.value,
})
}
/>

) : (

<Flex
align="center"
gap={3}
>

<Icon as={FiMail}/>

<Text>
{profile.user.email}
</Text>

</Flex>

)}
            </Flex>

    </Box>

    {/* ACTION BUTTONS */}

    <Flex
      mt={8}
      gap={4}
      wrap="wrap"
      justify="center"
    >
      {editing ? (
        <>
          <Button
            leftIcon={<FiSave />}
            bg="#4F46E5"
            color="white"
            _hover={{
              bg: "#4338CA",
              transform: "translateY(-2px)",
            }}
            transition="0.25s"
            onClick={handleUpdate}
          >
            Save Changes
          </Button>

          <Button
            leftIcon={<FiX />}
            variant="outline"
            borderRadius="12px"
            onClick={() => {
              setEditing(false);

              setFormData({
                name: profile.user.name,
                email: profile.user.email,
              });
            }}
          >
            Cancel
          </Button>
        </>
      ) : (
        <Button
          leftIcon={<FiEdit />}
          bg="#4F46E5"
          color="white"
          borderRadius="12px"
          _hover={{
            bg: "#4338CA",
            transform: "translateY(-2px)",
          }}
          transition="0.25s"
          onClick={() => setEditing(true)}
        >
          Edit Profile
        </Button>
      )}
    </Flex>

    {/* ACHIEVEMENT CARD */}

    <Box
      mt={10}
      w="100%"
      maxW="1000px"
      bg="white"
      borderRadius="24px"
      boxShadow="sm"
      p={8}
    >
      <Heading
        size="md"
        mb={5}
      >
        Placement Progress
      </Heading>

      <Text
        color="gray.600"
        lineHeight="1.8"
      >
        You have completed{" "}
        <b>{profile.completedTasks}</b> out of{" "}
        <b>{profile.totalTasks}</b> tasks with an overall
        preparation progress of <b>{completion}%</b>.
      </Text>

      <Badge
        mt={5}
        colorScheme={
          completion >= 80
            ? "green"
            : completion >= 50
            ? "yellow"
            : "red"
        }
        px={4}
        py={2}
        borderRadius="full"
      >
        {completion >= 80
          ? "Excellent Progress 🚀"
          : completion >= 50
          ? "Keep Going 💪"
          : "Let's Start Learning 📚"}
      </Badge>
    </Box>

    {/* FOOTER */}

    <Text
      mt={10}
      color="gray.500"
      fontSize="sm"
      textAlign="center"
    >
      AI Placement Coach • Track your learning, stay consistent and achieve your placement goals.
    </Text>

  </Flex>

</Box>
);
};

export default Profile;