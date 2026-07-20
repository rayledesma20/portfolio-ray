/*
   Copyright (C), 2024-2025, Sugar Ray
   Author: Sugar Ray
   FileName: SocialLinks.jsx
   Version: 1.0.0
   Creation: 26/11/2025
   Last modification: 20/07/2026
*/

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons, profile } from "../Constants/constants";

const SocialLinks = () => {
  return (
    <div className="w-full h-[100px] bg-grayscale-950 flex justify-center items-center gap-5 p-6">
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <FontAwesomeIcon
          className="text-3xl text-grayscale-25 hover:text-primary-200 hover:scale-[1.1] transition-all duration-75"
          icon={icons.faLinkedin}
        />
      </a>
      <a href={`mailto:${profile.email}`} aria-label="Email">
        <FontAwesomeIcon
          className="text-3xl text-grayscale-25 hover:text-primary-200 hover:scale-[1.1] transition-all duration-75"
          icon={icons.faEnvelope}
        />
      </a>
    </div>
  );
};

export default SocialLinks;
