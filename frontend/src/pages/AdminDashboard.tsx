import { useState } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Building2, CalendarCheck, Users, DollarSign, ImagePlus, Loader2, Plus, MapPin, ArrowUpRight, Pencil, X } from 'lucide-react'
import { hotelsApi, adminApi, uploadApi, type AdminBooking } from '../services/api'
import { useAuthStore } from '../stores/authStore'
import { useNavigate } from 'react-router-dom'
import { toast } from '../stores/toastStore'
import { hotelImage } from '../lib/images'
import type { Hotel } from '../types'

interface HotelFormData {
  name: string
  description: string
  city: string
  address: string
  phone: string
  email: string
  price: number
  imageUrl: string
}

const emptyForm: HotelFormData = {
  name: '', description: '', city: '', address: '', phone: '', email: '', price: 0, imageUrl: '',
}

export default function AdminDashboard() {
  const { t } = useTranslation()
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadingId, setUploadingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<HotelFormData>(emptyForm)
  const [editingHotel, setEditingHotel] = useState<Hotel | null>(null)
  const [editData, setEditData] = useState<HotelFormData>(emptyForm)

  const isAdmin = user?.role === 'admin'

  const { data: hotels, refetch } = useQuery({
    queryKey: ['hotels'],
    queryFn: () => hotelsApi.getAll(),
    enabled: isAdmin,
  })

  const { data: bookingsRes } = useQuery({
    queryKey: ['admin', 'bookings'],
    queryFn: () => adminApi.getAllBookings(),
    enabled: isAdmin,
  })

  const { data: usersRes } = useQuery({
    queryKey: ['admin', 'users'],
    queryFn: () => adminApi.getUsers(),
    enabled: isAdmin,
  })

  const createHotelMutation = useMutation({
    mutationFn: (data: HotelFormData) => hotelsApi.create(data),
    onSuccess: () => {
      toast.success(t('toast.hotelCreated'))
      setShowForm(false)
      setFormData(emptyForm)
      refetch()
    },
    onError: () => {
      toast.error(t('toast.hotelCreateError'))
    },
  })

  const updateHotelMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: HotelFormData }) => hotelsApi.update(id, data),
    onSuccess: () => {
      toast.success(t('admin.hotelUpdated'))
      setEditingHotel(null)
      refetch()
    },
    onError: () => toast.error(t('admin.hotelUpdateError')),
  })

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-transparent flex items-center justify-center px-4">
        <div className="card card-body text-center max-w-sm">
          <h1 className="text-xl font-bold text-rose-400 mb-2">{t('admin.accessDenied')}</h1>
          <p className="text-muted mb-6">{t('admin.onlyAdmins')}</p>
          <button onClick={() => navigate('/')} className="btn-primary">
            {t('admin.goHome')}
          </button>
        </div>
      </div>
    )
  }

  const bookings: AdminBooking[] = bookingsRes?.data ?? []
  const revenue = bookings.filter((b) => b.status === 'Confirmed').reduce((s, b) => s + (b.totalPrice || 0), 0)
  const stats = [
    { icon: Building2, label: t('admin.statHotels'), value: hotels?.data?.length ?? 0 },
    { icon: CalendarCheck, label: t('admin.statBookings'), value: bookings.length },
    { icon: Users, label: t('admin.statUsers'), value: usersRes?.data?.length ?? 0 },
    { icon: DollarSign, label: t('admin.statRevenue'), value: `$${revenue}` },
  ]

  const handleImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const res = await uploadApi.image(file)
      setFormData((f) => ({ ...f, imageUrl: res.data.url }))
      toast.success(t('toast.imageUploaded'))
    } catch {
      toast.error(t('toast.imageUploadError'))
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    createHotelMutation.mutate(formData)
  }

  const handleHotelPhoto = async (hotelId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadingId(hotelId)
    try {
      const res = await uploadApi.image(file)
      const hotel = hotels?.data?.find((item: Hotel) => item.id === hotelId)
      if (!hotel) throw new Error('Hotel not found')
      await hotelsApi.update(hotelId, {
        name: hotel.name,
        description: hotel.description,
        city: hotel.city,
        address: hotel.address,
        phone: hotel.phone,
        email: hotel.email,
        price: hotel.price,
        imageUrl: res.data.url,
      })
      toast.success(t('admin.photoUpdated'))
      refetch()
    } catch {
      toast.error(t('admin.photoUpdateError'))
    } finally {
      setUploadingId(null)
      e.target.value = ''
    }
  }

  const openEdit = (hotel: Hotel) => {
    setEditingHotel(hotel)
    setEditData({
      name: hotel.name,
      description: hotel.description,
      city: hotel.city,
      address: hotel.address,
      phone: hotel.phone ?? '',
      email: hotel.email ?? '',
      price: hotel.price,
      imageUrl: hotel.images?.[0] ?? '',
    })
  }

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingHotel) updateHotelMutation.mutate({ id: editingHotel.id, data: editData })
  }

  return (
    <div className="min-h-screen bg-transparent">
      <div className="page-header admin-header">
        <div className="page-header-inner flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="page-eyebrow">{t('admin.overview')}</p>
            <h1 className="text-4xl md:text-5xl font-bold font-display">{t('admin.title')}</h1>
            <p className="text-indigo-100 mt-2 max-w-xl">{t('admin.subtitle')}</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className={showForm ? 'btn-secondary' : 'btn-primary'}>
            {!showForm && <Plus size={18} />}{showForm ? t('common.cancel') : t('admin.addHotel')}
          </button>
        </div>
      </div>

      <div className="container-app py-10 md:py-14">
        {/* Analytics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-12">
          {stats.map((s, index) => (
            <div key={s.label} className="card admin-stat-card card-body">
              <span className="admin-stat-index">0{index + 1}</span>
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-linear-to-br from-indigo-500/20 to-cyan-500/20 text-accent mb-5">
                <s.icon size={18} />
              </span>
              <p className="text-3xl font-bold text-app tracking-tight">{s.value}</p>
              <p className="text-muted text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Add Hotel Form */}
        {showForm && (
          <div className="card card-body mb-8">
            <h2 className="section-title mb-6">{t('admin.addNewHotel')}</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">{t('admin.hotelName')}</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="input"
                    placeholder={t('admin.hotelNamePlaceholder')}
                  />
                </div>

                <div>
                  <label className="label">{t('admin.city')}</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    required
                    className="input"
                    placeholder={t('admin.cityPlaceholder')}
                  />
                </div>

                <div>
                  <label className="label">{t('admin.address')}</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    required
                    className="input"
                    placeholder={t('admin.addressPlaceholder')}
                  />
                </div>

                <div>
                  <label className="label">{t('admin.pricePerNight')}</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                    required
                    className="input"
                    placeholder={t('admin.pricePlaceholder')}
                  />
                </div>

                <div>
                  <label className="label">{t('common.phone')}</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="input"
                    placeholder={t('admin.phonePlaceholder')}
                  />
                </div>

                <div>
                  <label className="label">{t('common.email')}</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="input"
                    placeholder={t('admin.emailPlaceholder')}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="label">{t('admin.description')}</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    rows={3}
                    className="input"
                    placeholder={t('admin.descriptionPlaceholder')}
                  />
                </div>

                {/* Hotel image */}
                <div className="md:col-span-2">
                  <label className="label">{t('admin.hotelImage')}</label>
                  <div className="flex items-center gap-4">
                    <div className="w-28 h-20 rounded-xl overflow-hidden border border-app surface-2 shrink-0 grid place-items-center">
                      {formData.imageUrl ? (
                        <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <ImagePlus size={22} className="text-subtle" />
                      )}
                    </div>
                    <div>
                      <label className="btn-secondary cursor-pointer">
                        {uploading ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} />}
                        {uploading ? t('admin.uploading') : t('admin.uploadImage')}
                        <input type="file" accept="image/*" onChange={handleImage} className="hidden" disabled={uploading} />
                      </label>
                      <p className="text-subtle text-xs mt-2">{t('admin.imageHint')}</p>
                    </div>
                  </div>
                </div>
              </div>

              <button type="submit" disabled={createHotelMutation.isPending || uploading} className="btn-primary btn-block">
                {createHotelMutation.isPending ? t('admin.creating') : t('admin.createHotel')}
              </button>
            </form>
          </div>
        )}

        {/* Hotels List */}
        <div>
          <div className="flex items-end justify-between gap-4 mb-7">
            <div>
              <p className="page-eyebrow text-accent!">{t('admin.portfolio')}</p>
              <h2 className="section-title">{t('admin.allHotels')}</h2>
            </div>
            <span className="badge-gray">{hotels?.data?.length ?? 0} {t('admin.statHotels')}</span>
          </div>

          {hotels?.data && hotels.data.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hotels.data.map((hotel: Hotel) => (
                <div key={hotel.id} className="card card-hover admin-hotel-card overflow-hidden group">
                  {/* Image with overlay upload button */}
                  <div className="relative group/img h-52 overflow-hidden">
                    <img
                      src={hotelImage(hotel.images?.[0], hotel.id)}
                      alt={hotel.name}
                      className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <label className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-slate-950/60 opacity-0 group-hover/img:opacity-100 transition cursor-pointer">
                      {uploadingId === hotel.id ? (
                        <Loader2 size={24} className="text-white animate-spin" />
                      ) : (
                        <>
                          <ImagePlus size={24} className="text-white" />
                          <span className="text-white text-xs font-semibold">{t('admin.addPhoto')}</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={uploadingId === hotel.id}
                        onChange={(e) => handleHotelPhoto(hotel.id, e)}
                      />
                    </label>
                  </div>
                  <div className="card-body">
                    <div className="flex items-start justify-between gap-3 mb-1">
                      <h3 className="text-lg font-bold text-app">{hotel.name}</h3>
                      <div className="flex items-center gap-2 shrink-0">
                        <button onClick={() => openEdit(hotel)} className="admin-edit-button" title={t('admin.editHotel')}>
                          <Pencil size={15} />
                        </button>
                        <span className="badge-gray">⭐ {hotel.rating}</span>
                      </div>
                    </div>
                    <p className="text-subtle text-sm mb-3 flex items-start gap-1.5"><MapPin size={14} className="mt-0.5 shrink-0 text-accent" /> {hotel.city} • {hotel.address}</p>
                    <p className="text-muted text-sm line-clamp-2 mb-4">{hotel.description}</p>
                    <div className="flex items-end justify-between border-t border-app pt-4">
                      <p className="text-accent font-bold text-xl">${hotel.price} <span className="text-subtle font-normal text-sm">{t('common.perNight')}</span></p>
                      <ArrowUpRight size={18} className="text-subtle transition group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-subtle text-center py-12">{t('admin.noHotels')}</p>
          )}
        </div>
      </div>

      {editingHotel && (
        <div className="admin-modal-backdrop" role="presentation" onMouseDown={() => setEditingHotel(null)}>
          <div className="admin-edit-modal card" role="dialog" aria-modal="true" aria-labelledby="edit-hotel-title" onMouseDown={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <div>
                <p className="page-eyebrow text-accent!">{t('admin.hotelDetails')}</p>
                <h2 id="edit-hotel-title" className="text-2xl font-bold text-app">{t('admin.editHotel')}</h2>
              </div>
              <button onClick={() => setEditingHotel(null)} className="admin-modal-close" aria-label={t('common.cancel')}><X size={20} /></button>
            </div>

            <form onSubmit={handleEditSubmit} className="admin-edit-form">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div><label className="label">{t('admin.hotelName')}</label><input className="input" required value={editData.name} onChange={(e) => setEditData({ ...editData, name: e.target.value })} /></div>
                <div><label className="label">{t('admin.city')}</label><input className="input" required value={editData.city} onChange={(e) => setEditData({ ...editData, city: e.target.value })} /></div>
                <div className="md:col-span-2"><label className="label">{t('admin.address')}</label><input className="input" required value={editData.address} onChange={(e) => setEditData({ ...editData, address: e.target.value })} /></div>
                <div><label className="label">{t('common.phone')}</label><input type="tel" className="input" required value={editData.phone} onChange={(e) => setEditData({ ...editData, phone: e.target.value })} /></div>
                <div><label className="label">{t('common.email')}</label><input type="email" className="input" required value={editData.email} onChange={(e) => setEditData({ ...editData, email: e.target.value })} /></div>
                <div><label className="label">{t('admin.pricePerNight')}</label><input type="number" min="0" step="0.01" className="input" required value={editData.price} onChange={(e) => setEditData({ ...editData, price: Number(e.target.value) })} /></div>
                <div><label className="label">{t('admin.hotelImage')}</label><input className="input" value={editData.imageUrl} onChange={(e) => setEditData({ ...editData, imageUrl: e.target.value })} /></div>
                <div className="md:col-span-2"><label className="label">{t('admin.description')}</label><textarea rows={4} className="input resize-none" required value={editData.description} onChange={(e) => setEditData({ ...editData, description: e.target.value })} /></div>
              </div>
              <div className="admin-modal-actions">
                <button type="button" onClick={() => setEditingHotel(null)} className="btn-secondary">{t('common.cancel')}</button>
                <button type="submit" disabled={updateHotelMutation.isPending} className="btn-primary">
                  {updateHotelMutation.isPending && <Loader2 size={17} className="animate-spin" />}
                  {updateHotelMutation.isPending ? t('admin.saving') : t('common.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
