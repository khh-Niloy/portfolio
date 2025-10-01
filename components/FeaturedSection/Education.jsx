import React from "react";
import { CircleCheck } from "lucide-react";

export default function Education() {
  return (
    <div className="flex gap-2">
      <div className="px-5 py-5 w-[60%]">
        <h1 className="text-2xl font-semibold text-white">
          Education <span className="text-3xl">🎓</span>
        </h1>
        <div className="text-white space-y-2 mt-3">
          <h2 className="text-lg font-semibold">BSc in Software Engineering</h2>
          <p className="text-sm text-gray-300">
            Daffodil International University, Dhaka
          </p>
          <p className="text-sm text-gray-500 italic">2023 - Present</p>
        </div>
      </div>

      <div className="w-[40%] text-white my-auto">
        <div className="list-none space-y-2">
          <div className="flex items-start gap-2">
            {" "}
            <CircleCheck className="text-green-500 " />{" "}
            Code with a long-term mindset.
          </div>
          <div className="flex items-start gap-2">
            {" "}
            <CircleCheck className="text-green-500 " />{" "}
               generate unique and creative ideas.
          </div>
        </div>
      </div>
    </div>
  );
}
