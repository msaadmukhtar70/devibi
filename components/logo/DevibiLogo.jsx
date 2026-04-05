import Image from 'next/image';
import Link from 'next/link';
import logo from "../../public/assets/img_placeholder/devibi-logo.png";

const LogoDark = () => {
  return (
    <Link href='/' className='shrink-0'>
      <Image
        src={logo}
        alt='Devibi'
        width='128'
        height='48'
        className='h-auto w-[116px] sm:w-[128px]'
      />
    </Link>
  );
};

export default LogoDark;
