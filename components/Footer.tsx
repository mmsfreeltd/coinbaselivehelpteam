import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full  pt-20 pb-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Logo + Legal */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-blue-600">coinbase</h3>

            <div className="text-gray-500 text-sm space-y-2">
              <p>© 2025 Coinbase.</p>
              <p>
                <Link href="#" className="hover:text-blue-600">
                  Privacy
                </Link>{' '}
                •{' '}
                <Link href="#" className="hover:text-blue-600">
                  Terms & Conditions
                </Link>
              </p>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-6">Company</h4>
            <ul className="space-y-4 text-gray-600">
              <li>
                <Link href="#">About</Link>
              </li>
              <li>
                <Link href="#">Careers</Link>
              </li>
              <li>
                <Link href="#">Blog</Link>
              </li>
              <li>
                <Link href="#">Press</Link>
              </li>
              <li>
                <Link href="#">Security</Link>
              </li>
              <li>
                <Link href="#">Investors</Link>
              </li>
              <li>
                <Link href="#">Vendors</Link>
              </li>
              <li>
                <Link href="#">Legal & Privacy</Link>
              </li>
            </ul>
          </div>

          {/* Individuals + Businesses */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-6">Individuals</h4>
            <ul className="space-y-4 text-gray-600 mb-8">
              <li>
                <Link href="#">Buy & Sell</Link>
              </li>
              <li>
                <Link href="#">Base</Link>
              </li>
              <li>
                <Link href="#">Card</Link>
              </li>
              <li>
                <Link href="#">Derivatives</Link>
              </li>
            </ul>

            <h5 className="font-semibold text-gray-900 mb-4">Businesses</h5>
            <ul className="space-y-4 text-gray-600">
              <li>
                <Link href="#">Institutional</Link>
              </li>
              <li>
                <Link href="#">Prime</Link>
              </li>
              <li>
                <Link href="#">Asset Hub</Link>
              </li>
              <li>
                <Link href="#">Commerce</Link>
              </li>
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-6">Learn</h4>
            <ul className="space-y-4 text-gray-600 mb-8">
              <li>
                <Link href="#">Explore</Link>
              </li>
              <li>
                <Link href="#">Market statistics</Link>
              </li>
              <li>
                <Link href="#">Crypto basics</Link>
              </li>
              <li>
                <Link href="#">Tips & tutorials</Link>
              </li>
              <li>
                <Link href="#">Crypto glossary</Link>
              </li>
              <li>
                <Link href="#">Market updates</Link>
              </li>
              <li>
                <Link href="#">What is a blockchain?</Link>
              </li>
              <li>
                <Link href="#">How to set up a crypto wallet?</Link>
              </li>
              <li>
                <Link href="#">How to send crypto?</Link>
              </li>
            </ul>

            <h5 className="font-semibold text-gray-900 mb-4">Asset prices</h5>
            <ul className="space-y-4 text-gray-600">
              <li>
                <Link href="#">Bitcoin price</Link>
              </li>
              <li>
                <Link href="#">Ethereum price</Link>
              </li>
              <li>
                <Link href="#">Solana price</Link>
              </li>
              <li>
                <Link href="#">XRP price</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-6">Support</h4>
            <ul className="space-y-4 text-gray-600">
              <li>
                <Link href="#">Help center</Link>
              </li>
              <li>
                <Link href="#">Contact us</Link>
              </li>
              <li>
                <Link href="#">Account information</Link>
              </li>
              <li>
                <Link href="#">Payment methods</Link>
              </li>
              <li>
                <Link href="#">Account access</Link>
              </li>
              <li>
                <Link href="#">Supported crypto</Link>
              </li>
              <li>
                <Link href="#">ID verification</Link>
              </li>
              <li>
                <Link href="#">Status</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
