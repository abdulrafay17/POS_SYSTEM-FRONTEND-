import { useState } from 'react'
import table from '../../assets/images/tables.svg'
import PersonsModal from './modal'
export default function Table({floor, setFloor, setOrder, order, setSelectedTable, setPersons, persons, selectedTable}) {
    const [showModal, setShowModal] = useState(false);


    return (
        <>
        <div className="flex justify-between gap-4">
            <article
                onClick={() => {
                setSelectedTable(floor === "floor1" ? "T1" : "T7");
                setShowModal(true);
                }}
                className="cursor-pointer relative flex justify-center"
            >
                <img src={table} alt="table" className="h-32 md:h-40 lg:h-48 xl:h-56 object-contain" />
                <span className="absolute bottom-3 inset-0 flex items-center justify-center text-xl text-orange-200 z-10">
                {floor === "floor1" ? "T1" : "T7"}
                </span>
            </article>

            <article
                onClick={() => {
                setSelectedTable(floor === "floor1" ? "T2" : "T8");
                setShowModal(true);
                }}
                className="cursor-pointer relative"
            >
                <img src={table} alt="table" className="h-32 md:h-40 lg:h-48 xl:h-56 object-contain" />
                <span className="absolute bottom-3 inset-0 flex items-center justify-center text-xl text-orange-200 z-10">
                {floor === "floor1" ? "T2" : "T8"}
                </span>
            </article>

            <article
                onClick={() => {
                setSelectedTable(floor === "floor1" ? "T3" : "T9");
                setShowModal(true);
                }}
                className="cursor-pointer relative"
            >
                <img src={table} alt="table" className="h-32 md:h-40 lg:h-48 xl:h-56 object-contain" />
                <span className="absolute bottom-3 inset-0 flex items-center justify-center text-xl text-orange-200 z-10">
                {floor === "floor1" ? "T3" : "T9"}
                </span>
            </article>
            </div>

            <div className="flex justify-between gap-4 mt-6">
            <article
                onClick={() => {
                setSelectedTable(floor === "floor1" ? "T4" : "T10");
                setShowModal(true);
                }}
                className="cursor-pointer relative"
            >
                <img src={table} alt="table" className="h-32 md:h-40 lg:h-48 xl:h-56 object-contain" />
                <span className="absolute bottom-3 inset-0 flex items-center justify-center text-xl text-orange-200 z-10">
                {floor === "floor1" ? "T4" : "T10"}
                </span>
            </article>

            <article
                onClick={() => {
                setSelectedTable(floor === "floor1" ? "T5" : "T11");
                setShowModal(true);                }}
                className="cursor-pointer relative"
            >
                <img src={table} alt="table" className="h-32 md:h-40 lg:h-48 xl:h-56 object-contain" />
                <span className="absolute bottom-3 inset-0 flex items-center justify-center text-xl text-orange-200 z-10">
                {floor === "floor1" ? "T5" : "T11"}
                </span>
            </article>

            <article
                onClick={() => {
                setSelectedTable(floor === "floor1" ? "T6" : "T12");
                setShowModal(true);
                }}
                className="cursor-pointer relative"
            >
                <img src={table} alt="table" className="h-32 md:h-40 lg:h-48 xl:h-56 object-contain" />
                <span className="absolute bottom-3 inset-0 flex items-center justify-center text-xl text-orange-200 z-10">
                {floor === "floor1" ? "T6" : "T12"}
                </span>
            </article>
            </div>

            {showModal && (
            <PersonsModal
                persons={persons}
                setPersons={setPersons}
                onClose={() => setShowModal(false)}
            />
            )}
        </>
    )
}