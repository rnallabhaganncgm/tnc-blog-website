"use client"

export default function Disclosure() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <h2 className="text-lg font-semibold text-black mb-8">
          Disclosure
        </h2>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-sm text-[#6B6B6B] leading-relaxed">
          
          {/* Left column */}
          <div className="space-y-6">
            <p>
              TheNewsCrypto Media Pvt. Ltd. (“TheNewsCrypto”) is not the issuer or
              producer of any financial products mentioned on this website (the
              “Products”) and holds no responsibility or obligation toward
              investors in such Products.
            </p>

            <p>
              The only relationship between TheNewsCrypto and Global Markets
              Crypto Intelligence (“GMCI”) or Index Innovation B.V.
              (“Index Innovation”) is the licensing of GMCI indices. These
              indices are independently created, calculated, and maintained by
              GMCI or its affiliates.
            </p>

            <p>
              Investors do not acquire any rights, interests, or any
              relationship of any kind with TheNewsCrypto by investing in these
              Products. The Products are not sponsored, endorsed, sold, or
              promoted by TheNewsCrypto. TheNewsCrypto makes no representation or
              warranty, express or implied, regarding the advisability of
              investing in these Products or in any securities generally, nor
              the accuracy or performance of the GMCI indices.
            </p>

            <p>
              TheNewsCrypto is not involved in determining the timing, pricing,
              or quantities of any Products issued and bears no responsibility
              for their administration, marketing, or trading.
            </p>

            <p>
              Any licensing agreements between TheNewsCrypto, GMCI, or its
              affiliates exist solely for the benefit of those parties and not
              for investors or any third party.
            </p>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            <p>
              <span className="font-medium text-black">
                Disclaimer of Warranties and Liabilities
              </span>
              <br />
              TheNewsCrypto assumes no liability to GMCI, investors, or third
              parties for the accuracy, completeness, or quality of any GMCI
              data or for any delays or interruptions in its publication. No
              warranties—express or implied—are made regarding the results
              obtained from the use of GMCI or any related data. TheNewsCrypto
              expressly disclaims any warranties of merchantability or fitness
              for a particular purpose.
            </p>

            <p>
              TheNewsCrypto reserves the right to modify, suspend, or discontinue
              any data publication related to GMCI at any time. The company
              shall not be liable for direct, indirect, or consequential
              damages, including loss of profits, arising from the use of GMCI
              data or related Products.
            </p>

            <p>
              <span className="font-medium text-black">
                Investment and Tax Disclaimer
              </span>
              <br />
              Neither GMCI nor TheNewsCrypto guarantees that investment products
              based on GMCI indices will accurately track index performance or
              deliver positive investment results. Neither entity provides
              investment nor tax advice. Prospective investors should perform
              independent due diligence and consult qualified financial and tax
              advisors before making any investment decisions. Past performance
              of any index is not indicative of future results.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
