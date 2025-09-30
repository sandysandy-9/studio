import Link from 'next/link';
import './globals.css';

export default function NotFound() {
  return (
    <section className="page_404">
      <div className="container mx-auto">
        <div className="row">
          <div className="col-sm-12 ">
            <div className="col-sm-10 col-sm-offset-1  text-center">
              <div className="four_zero_four_bg">
                <h1 className="text-center ">404</h1>
              </div>

              <div className="contant_box_404">
                <h3 className="font-headline text-3xl font-bold">Look like you're lost</h3>

                <p>the page you are looking for not avaible!</p>

                <Link href="/" className="link_404">
                  Go to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
