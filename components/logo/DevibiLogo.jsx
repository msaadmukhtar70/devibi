import Image from 'next/image';
import Link from 'next/link';
import logo from "../../public/assets/img_placeholder/devibi-logo.png";

const LogoDark = () => {
  return (
    <Link href='/'>
      <Image src={logo} alt='AIMass' width='128' height='48' />
    </Link>
  );
};

export default LogoDark;
