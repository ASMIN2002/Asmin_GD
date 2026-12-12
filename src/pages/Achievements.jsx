import { useState } from "react";
import { Download, Eye, X, Award, FileText, Trophy } from "lucide-react";
import achievementsData from "../data/achievementsData";

function Achievements() {
    const [selected, setSelected] = useState(null);
    const { certificates, resume, other } = achievementsData;

    return (
        <section className="relative min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 transition-colors">
            <div className="relative z-10 max-w-6xl mx-auto px-5 py-10">

                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-slate-100 mb-2">
                    Achievements
                </h1>
                <p className="text-slate-500 dark:text-slate-400 mb-10">
                    Certificates, resume, and other milestones.
                </p>

                {resume && (
                    <div className="mb-12 p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400">
                                <FileText size={24} />
                            </div>
                            <div>
                                <h2 className="font-bold text-slate-800 dark:text-slate-100">{resume.title}</h2>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{resume.description}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <a
                                href={resume.file}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 text-sm font-semibold transition-colors"
                            >
                                <Eye size={16} /> View
                            </a>
                            <a
                                href={resume.file}
                                download
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-semibold transition-colors"
                            >
                                <Download size={16} /> Download
                            </a>
                        </div>
                    </div>
                )}

                {certificates?.length > 0 && (
                    <>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
                            <Award size={20} /> Certificates
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                            {certificates.map((cert) => (
                                <div key={cert.id} className="group">
                                    <div
                                        onClick={() => setSelected(cert)}
                                        className="relative aspect-[4/3] overflow-hidden rounded-xl cursor-pointer bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:-translate-y-1 hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-300"
                                    >
                                        <img
                                            src={cert.image}
                                            alt={cert.title}
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="mt-2 px-1">
                                        <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-100 leading-snug">
                                            {cert.title}
                                        </h3>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                            {cert.year}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {other?.length > 0 && (
                    <>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-12 mb-4 flex items-center gap-2">
                            <Trophy size={20} /> Other Achievements
                        </h2>
                        <ul className="space-y-3">
                            {other.map((o) => (
                                <li
                                    key={o.id}
                                    className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                                >
                                    <h3 className="font-semibold text-slate-800 dark:text-slate-100">{o.title}</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{o.description}</p>
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </div>

            {selected && (
                <div
                    onClick={() => setSelected(null)}
                    className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease]"
                >
                    <button
                        onClick={() => setSelected(null)}
                        aria-label="Close"
                        className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 sm:p-2.5 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
                    >
                        <X size={26} />
                    </button>

                    <div className="flex flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
                        <img
                            src={selected.image}
                            alt={selected.title}
                            className="max-w-[96vw] max-h-[78vh] sm:max-h-[80vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
                        />
                        <div className="text-center">
                            <h3 className="text-white font-bold text-lg sm:text-xl">{selected.title}</h3>
                            <p className="text-slate-300 text-sm mt-0.5">{selected.year}</p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default Achievements;