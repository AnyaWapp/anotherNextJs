import { GetStaticProps } from "next";

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: {
      names: ["Anya", "Liam", "Reese", "James"],
    },
  };
};

export default function NamesSSG({ names }: { names: string[] }) {
  return (
    <div>
      <h1>namesnams</h1>
      <ul>
        {names.map((name, i) => (
          <li key={i}>{name}</li>
        ))}
      </ul>
    </div>
  );
}
