import Image from "next/image";

const Logo = () => {
  return (
    <div>
      <Image src="/logo.png" alt="logo" width={120} height={140} />
    </div>
  );
};
export default Logo;
