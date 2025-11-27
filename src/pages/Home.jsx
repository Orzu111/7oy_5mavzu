import {
  Card,
  Container,
  Grid,
  Image,
  Text,
  Group,
  Badge,
  Button,
} from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import API from "../api/API";

const Home = () => {
  const navigate = useNavigate();

  const {
    data: users,
    isLoading,
    isPending,
    error,
  } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const { data } = await API.get("/users");
      return data;
    },
  });

  function handleNavigate(link) {
    navigate`https://${link}`;
  }

  return (
    <Container>
      {isPending && "Loading..."}
      <Grid gutter={10}>
        {users?.map((user) => (
          <Grid.Col
            key={user.id}
            span={3}
            onClick={() => navigate(`user/${user.id}`)}
          >
            <Card key={user.id} shadow="sm" padding="lg" radius="md" withBorder>
              <Card.Section component="a" href="https://mantine.dev/">
                <Image
                  src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-8.png"
                  height={160}
                  alt="Norway"
                />
              </Card.Section>

              <Group justify="space-between" mt="md" mb="xs">
                <Text fw={500}>{user.name}</Text>
                <Badge color="pink">+{user.phone}</Badge>
              </Group>

              <Text w={200} size="sm" c="dimmed" lineClamp={2}>
                With Fjord Tours you can explore more of the magical fjord
                landscapes with tours and activities on and around the fjords of
                Norway
              </Text>

              <Button
                onClick={() => handleNavigate(user.website)}
                color="blue"
                fullWidth
                mt="md"
                radius="md"
              >
                {user.website}
              </Button>
            </Card>
          </Grid.Col>
        ))}
      </Grid>
    </Container>
  );
};

export default Home;
