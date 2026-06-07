import { Astroid } from "lucide-react";
interface Props {
  date: string;
  text: string;
}
const Asistant = ({ date, text }: Props) => {
  return (
    <div className="flex items-start justify-start">
      <div className="max-w-max bg-(--blue)/80 border-2 border-(--gray)/20 rounded-xl h-auto inline-block px-4 py-3">
        <div className="flex gap-2 items-center justify-center">
          <div className="bg-(--blue-hover)/50 rounded-full flex w-10 h-10 items-center justify-center">
            <span className="text-(--white) px-2">
              <Astroid />
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="text-(--white) font-medium text-[14px]">{text}</h3>
            <p className="text-[14px] font-medium text-(--gray)">{date}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Asistant;
