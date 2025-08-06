import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="flex items-center">
      <div className="relative mr-2">
        <div className="absolute inset-0 bg-cyan-400/30 rounded-md blur-sm"></div>
        <div className="w-10 h-10 rounded-md bg-gradient-to-br from-orange-600 to-yellow-600 border border-indigo-400/30 flex items-center justify-center relative shadow-lg shadow-indigo-800/20">
          <div className="absolute inset-[3px] bg-gray-900 rounded-[4px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-900/20 to-yellow-900/20"></div>
            <div className="font-bold text-lg bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">NU</div>
          </div>
        </div>
      </div>
      <div className="text-xl font-medium bg-gradient-to-r from-gray-400 via-gray-400 to-gray-400 bg-clip-text text-transparent flex items-center">
        NovaUI
      </div>
    </div>
  );
};

export default Logo;