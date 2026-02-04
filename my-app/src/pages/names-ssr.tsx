import { GetServerSideProps, NextPage } from "next";

type Props = {
  message: string;
};

export const getServerSideProps: GetServerSideProps<Props> = async () => {
  return {
    props: {
      message: "Hello World! But in SSR this time",
    },
  };
};

const Page: NextPage<Props> = ({ message }) => {
  return <p>{message}</p>;
};

export default Page;