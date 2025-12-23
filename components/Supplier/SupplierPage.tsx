import Image from 'next/image';
import ArabicEmiratesFlag from '@/app/assets/assets/Layout1/Image/flags/AE@2x.png';
import AustraliaFlag from '@/app/assets/assets/Layout1/Image/flags/GB@2x.png';
import USFlag from '@/app/assets/assets/Layout1/Image/flags/US@2x.png';
import RussiaFlag from '@/app/assets/assets/Layout1/Image/flags/RU@2x.png';
import DenmarkFlag from '@/app/assets/assets/Layout1/Image/flags/DK@2x.png';
import FranceFlag from '@/app/assets/assets/Layout1/Image/flags/FR@2x.png';

const SuppliersPage = () => {
  return (
    <div className="my-8 px-4">
      {/* Main Container - 1140px width */}
      <div className="max-w-[1140px] mx-auto">
        
        {/* Title - Screenshot jaisa */}
        <h1 className="text-2xl font-bold text-gray-800 mb-10">
          Suppliers by region
        </h1>
        
        {/* First Row - 4 Countries (Exactly like screenshot) */}
        <div className=" gap-8 flex-1 grid grid-cols-5 grid-rows-2">
          
          {/* Arabic Emirates */}
          <div className="w-[calc(25%-24px)] min-w-[200px]">
            <div className="flex items-center mb-2">
              <div className="relative w-8 h-8 mr-3">
                <Image
                  src={ArabicEmiratesFlag}
                  alt="Arabic Emirates flag"
                  fill
                  className="object-contain"
                  sizes="32px"
                />
              </div>
              <span className="font-medium text-gray-800 text-lg">Arabic Emirates</span>
            </div>
            <div className="text-gray-600 pl-11">shopname.ae</div>
          </div>
          
          {/* Australia */}
          <div className="w-[calc(25%-24px)] min-w-[200px]">
            <div className="flex items-center mb-2">
              <div className="relative w-8 h-8 mr-3">
                <Image
                  src={AustraliaFlag}
                  alt="Australia flag"
                  fill
                  className="object-contain"
                  sizes="32px"
                />
              </div>
              <span className="font-medium text-gray-800 text-lg">Australia</span>
            </div>
            <div className="text-gray-600 pl-11">name.ae</div>
          </div>
          
          {/* United States */}
          <div className="w-[calc(25%-24px)] min-w-[200px]">
            <div className="flex items-center mb-2">
              <div className="relative w-8 h-8 mr-3">
                <Image
                  src={USFlag}
                  alt="United States flag"
                  fill
                  className="object-contain"
                  sizes="32px"
                />
              </div>
              <span className="font-medium text-gray-800 text-lg">United States</span>
            </div>
            <div className="text-gray-600 pl-11">pname .ae</div>
          </div>
          
          {/* Russia */}
          <div className="w-[calc(25%-24px)] min-w-[200px]">
            <div className="flex items-center mb-2">
              <div className="relative w-8 h-8 mr-3">
                <Image
                  src={RussiaFlag}
                  alt="Russia flag"
                  fill
                  className="object-contain"
                  sizes="32px"
                />
              </div>
              <span className="font-medium text-gray-800 text-lg">Russia</span>
            </div>
            <div className="text-gray-600 pl-11">shopname.ru</div>
          </div>
            {/* Denmark */}
          <div className="w-[calc(50%-32px)] min-w-[250px]">
            <div className="flex items-center mb-2">
              <div className="relative w-8 h-8 mr-3">
                <Image
                  src={DenmarkFlag}
                  alt="Denmark flag"
                  fill
                  className="object-contain"
                  sizes="32px"
                />
              </div>
              <span className="font-medium text-gray-800 text-lg">Denmark</span>
            </div>
            <div className="text-gray-600 pl-11">denmark.com.dk</div>
          </div>
           {/* Arabic Emirates */}
          <div className="w-[calc(25%-24px)] min-w-[200px]">
            <div className="flex items-center mb-2">
              <div className="relative w-8 h-8 mr-3">
                <Image
                  src={ArabicEmiratesFlag}
                  alt="Arabic Emirates flag"
                  fill
                  className="object-contain"
                  sizes="32px"
                />
              </div>
              <span className="font-medium text-gray-800 text-lg">Arabic Emirates</span>
            </div>
            <div className="text-gray-600 pl-11">shopname.ae</div>
          </div>
{/* Denmark */}
          <div className="w-[calc(50%-32px)] min-w-[250px]">
            <div className="flex items-center mb-2">
              <div className="relative w-8 h-8 mr-3">
                <Image
                  src={DenmarkFlag}
                  alt="Denmark flag"
                  fill
                  className="object-contain"
                  sizes="32px"
                />
              </div>
              <span className="font-medium text-gray-800 text-lg">Denmark</span>
            </div>
            <div className="text-gray-600 pl-11">denmark.com.dk</div>
          </div>
        
          
          {/* France - Screenshot mein "| I France" hai, maine "I" ko flag se replace kar diya */}
          <div className="w-[calc(50%-32px)] min-w-[250px]">
            <div className="flex items-center mb-2">
              <div className="relative w-8 h-8 mr-3">
                <Image
                  src={FranceFlag}
                  alt="France flag"
                  fill
                  className="object-contain"
                  sizes="32px"
                />
              </div>
              <span className="font-medium text-gray-800 text-lg">France</span>
            </div>
            <div className="text-gray-600 pl-11">shopname.c</div>
          </div>
             
          {/* Australia */}
          <div className="w-[calc(25%-24px)] min-w-[200px]">
            <div className="flex items-center mb-2">
              <div className="relative w-8 h-8 mr-3">
                <Image
                  src={AustraliaFlag}
                  alt="Australia flag"
                  fill
                  className="object-contain"
                  sizes="32px"
                />
              </div>
              <span className="font-medium text-gray-800 text-lg">Australia</span>
            </div>
            <div className="text-gray-600 pl-11">name.ae</div>
          </div>
           {/* Russia */}
          <div className="w-[calc(25%-24px)] min-w-[200px]">
            <div className="flex items-center mb-2">
              <div className="relative w-8 h-8 mr-3">
                <Image
                  src={RussiaFlag}
                  alt="Russia flag"
                  fill
                  className="object-contain"
                  sizes="32px"
                />
              </div>
              <span className="font-medium text-gray-800 text-lg">Russia</span>
            </div>
            <div className="text-gray-600 pl-11">shopname.ru</div>
          </div>

        </div>
        
      </div>
    </div>
  );
};

export default SuppliersPage;