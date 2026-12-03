export default function Title({ children, light }) {
  return (
    <div className={"title" + (light ? " light" : "")}>
      <h2>{children}</h2>
      <p>We're gonna make our dreams come true</p>
      <i></i>
    </div>
  );
}