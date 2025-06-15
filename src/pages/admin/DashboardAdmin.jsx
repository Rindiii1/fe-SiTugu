import { DescriptionOutlined } from "@mui/icons-material";
import AppLayout from "../../layouts/admin/AdminLayout"

const DashboardAdmin  = () => {

    return (
        <AppLayout page="Dashboard">
            <section>
                <h2>Ringkasan Statistik</h2>
                <div>
                    <div>
                        <div>
                            <h3 className="text-base font-semibold">Total Survei</h3>
                            <h2 className="font-bold text-4xl">5</h2>
                            <small className="font-light text-base">Semua waktu</small>
                        </div>   
                        <div>
                            <div className="bg-[#1643F3] bg-opacity-15 w-fit h-fit rounded-full p-2.5">
                                <DescriptionOutlined fontSize="medium" color="#1643F3" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </AppLayout>
    )
}

export default DashboardAdmin;