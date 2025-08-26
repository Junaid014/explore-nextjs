import Link from 'next/link';
import React from 'react';

const AboutPage = () => {
       return (
              <div>
                    <p> this is about page</p>
                    <Link href="/about/address">
                    Address
                    </Link>
              </div>
       );
};

export default AboutPage;