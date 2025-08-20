"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Star,
  ArrowRight,
  Clock,
  Users,
  CheckCircle,
  Globe,
  Instagram,
  Twitter,
  Linkedin,
  Award,
  Shield,
  MessageCircle,
  FileText,
  Edit3,
  Save,
  X,
} from "lucide-react"
import Link from "next/link"

export default function InfluencerHubTemplate() {
  // State for editing
  const [isEditing, setIsEditing] = useState({})
  const [profileData, setProfileData] = useState({
    name: "Your Name Here",
    title: "Your Professional Title",
    headline: "Your professional headline goes here",
    bio: "Write your professional bio here. Describe your expertise, experience, and what makes you unique.",
    experience: "Your experience",
    clientsServed: "0",
    credentials: "Your credentials"
  })

  const [services, setServices] = useState([
    {
      id: "template-1",
      title: "Your First Service",
      description: "Describe what this service includes and how it helps your clients achieve their goals.",
      price: "$XXX",
      duration: "X weeks",
      steps: 5,
      completionRate: 0,
      clients: 0,
      rating: 0.0,
      popular: true,
      features: [
        "Feature 1 - what you'll provide",
        "Feature 2 - another benefit",
        "Feature 3 - additional value",
        "Feature 4 - ongoing support",
      ],
      icon: FileText,
      color: "from-violet-500 to-violet-600",
    },
    {
      id: "template-2",
      title: "Your Second Service",
      description: "Describe your premium or intensive service offering with more detailed support.",
      price: "$XXX",
      duration: "X weeks",
      steps: 6,
      completionRate: 0,
      clients: 0,
      rating: 0.0,
      popular: false,
      features: [
        "Premium feature 1",
        "Premium feature 2",
        "Premium feature 3",
        "Premium feature 4",
      ],
      icon: Users,
      color: "from-emerald-500 to-emerald-600",
    },
    {
      id: "template-3",
      title: "Quick Consultation",
      description: "Offer a shorter, more accessible option for clients who need quick guidance.",
      price: "$XX",
      duration: "30 minutes",
      steps: 2,
      completionRate: 0,
      clients: 0,
      rating: 0.0,
      popular: false,
      features: [
        "Focused session",
        "Expert guidance",
        "Actionable steps",
        "Follow-up resources",
      ],
      icon: MessageCircle,
      color: "from-navy-500 to-navy-600",
    },
  ])

  // This is a template page showing how an influencer's hub should look
  const templateInfluencer = {
    name: profileData.name,
    title: profileData.title,
    avatar: "/placeholder-avatar.svg",
    rating: 0.0,
    reviewCount: 0,
    bio: profileData.bio,
    experience: profileData.experience,
    clientsServed: profileData.clientsServed,
    credentials: profileData.credentials,
    socialLinks: {
      website: "#",
      instagram: "#",
      twitter: "#",
      linkedin: "#"
    }
  }

  // Functions for editing
  const startEdit = (field) => {
    setIsEditing({ ...isEditing, [field]: true })
  }

  const saveEdit = (field) => {
    setIsEditing({ ...isEditing, [field]: false })
  }

  const cancelEdit = (field) => {
    setIsEditing({ ...isEditing, [field]: false })
  }

  const updateField = (field, value) => {
    setProfileData({ ...profileData, [field]: value })
  }

  // Functions for editing services
  const updateService = (serviceId, field, value) => {
    setServices(services.map(service => 
      service.id === serviceId 
        ? { ...service, [field]: value }
        : service
    ))
  }

  const updateServiceFeature = (serviceId, featureIndex, value) => {
    setServices(services.map(service => 
      service.id === serviceId 
        ? { 
            ...service, 
            features: service.features.map((feature, index) => 
              index === featureIndex ? value : feature
            )
          }
        : service
    ))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-navy-50/20">
      {/* Template Notice */}
      <div className="bg-violet-100 border-b border-violet-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 bg-violet-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">!</span>
            </div>
            <p className="text-violet-800 text-sm font-medium">
              📝 Interactive Template: Hover over any text to edit it! Changes are temporary for preview only.
            </p>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-navy-100/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src={templateInfluencer.avatar}
                alt={templateInfluencer.name}
                className="w-16 h-16 rounded-full border-2 border-violet-200 bg-gray-100"
              />
              <div>
                {isEditing.name ? (
                  <div className="flex items-center space-x-2">
                    <Input
                      value={profileData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      className="text-2xl font-bold text-navy-900 bg-white border-violet-300"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') saveEdit('name')
                        if (e.key === 'Escape') cancelEdit('name')
                      }}
                      autoFocus
                    />
                    <Button size="sm" onClick={() => saveEdit('name')} className="bg-green-600 hover:bg-green-700">
                      <Save className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => cancelEdit('name')}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2 group">
                    <h1 className="text-2xl font-bold text-navy-900">{templateInfluencer.name}</h1>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      onClick={() => startEdit('name')}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-violet-600 hover:text-violet-700"
                    >
                      <Edit3 className="w-4 h-4" />
                    </Button>
                  </div>
                )}
                
                {isEditing.title ? (
                  <div className="flex items-center space-x-2 mt-1">
                    <Input
                      value={profileData.title}
                      onChange={(e) => updateField('title', e.target.value)}
                      className="text-navy-600 bg-white border-violet-300"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') saveEdit('title')
                        if (e.key === 'Escape') cancelEdit('title')
                      }}
                      autoFocus
                    />
                    <Button size="sm" onClick={() => saveEdit('title')} className="bg-green-600 hover:bg-green-700">
                      <Save className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => cancelEdit('title')}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2 group">
                    <p className="text-navy-600">{templateInfluencer.title}</p>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      onClick={() => startEdit('title')}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-violet-600 hover:text-violet-700"
                    >
                      <Edit3 className="w-4 h-4" />
                    </Button>
                  </div>
                )}
                <div className="flex items-center space-x-4 mt-1">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-500">{templateInfluencer.rating} ({templateInfluencer.reviewCount} reviews)</span>
                  </div>
                  <Badge className="bg-gray-100 text-gray-600">Setup Required</Badge>
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-3">
              <a href={templateInfluencer.socialLinks.website} className="text-gray-400 hover:text-violet-600 transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href={templateInfluencer.socialLinks.instagram} className="text-gray-400 hover:text-violet-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={templateInfluencer.socialLinks.twitter} className="text-gray-400 hover:text-violet-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href={templateInfluencer.socialLinks.linkedin} className="text-gray-400 hover:text-violet-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Bio Section */}
        <Card className="p-8 mb-8 border-navy-100">
          <div className="text-center max-w-2xl mx-auto">
            {isEditing.headline ? (
              <div className="flex flex-col items-center space-y-2 mb-4">
                <Input
                  value={profileData.headline}
                  onChange={(e) => updateField('headline', e.target.value)}
                  className="text-2xl font-bold text-navy-900 bg-white border-violet-300 text-center"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveEdit('headline')
                    if (e.key === 'Escape') cancelEdit('headline')
                  }}
                  autoFocus
                />
                <div className="flex items-center space-x-2">
                  <Button size="sm" onClick={() => saveEdit('headline')} className="bg-green-600 hover:bg-green-700">
                    <Save className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => cancelEdit('headline')}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="group mb-4">
                <h2 className="text-2xl font-bold text-navy-900 mb-2">
                  {profileData.headline}
                </h2>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  onClick={() => startEdit('headline')}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-violet-600 hover:text-violet-700"
                >
                  <Edit3 className="w-4 h-4 mr-1" />
                  Edit headline
                </Button>
              </div>
            )}
            
            {isEditing.bio ? (
              <div className="flex flex-col items-center space-y-2 mb-6">
                <Textarea
                  value={profileData.bio}
                  onChange={(e) => updateField('bio', e.target.value)}
                  className="text-navy-600 leading-relaxed bg-white border-violet-300 min-h-[100px] text-center"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.ctrlKey) saveEdit('bio')
                    if (e.key === 'Escape') cancelEdit('bio')
                  }}
                  autoFocus
                />
                <div className="flex items-center space-x-2">
                  <Button size="sm" onClick={() => saveEdit('bio')} className="bg-green-600 hover:bg-green-700">
                    <Save className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => cancelEdit('bio')}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-navy-400">Press Ctrl+Enter to save, Esc to cancel</p>
              </div>
            ) : (
              <div className="group mb-6">
                <p className="text-navy-600 leading-relaxed mb-2">
                  {templateInfluencer.bio}
                </p>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  onClick={() => startEdit('bio')}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-violet-600 hover:text-violet-700"
                >
                  <Edit3 className="w-4 h-4 mr-1" />
                  Edit bio
                </Button>
              </div>
            )}

            <div className="flex items-center justify-center space-x-8 text-sm text-navy-500">
              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4 text-gray-400" />
                <span>{templateInfluencer.experience}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-gray-400" />
                <span>{templateInfluencer.clientsServed} Clients Served</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-gray-400" />
                <span>{templateInfluencer.credentials}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Services Section */}
        <div className="mb-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-navy-900 mb-2">Your Services</h2>
            <p className="text-navy-600 max-w-2xl mx-auto">
              Create workflows for your services. Each workflow guides clients through your proven process.
            </p>
          </div>

          <div className="grid gap-6">
            {services.map((service) => (
              <Card key={service.id} className="p-8 hover:shadow-xl transition-all duration-300 border-navy-100 group hover:opacity-100 opacity-90">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-start space-x-4 flex-1">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center`}
                    >
                      <service.icon className="w-8 h-8 text-white" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        {isEditing[`service-title-${service.id}`] ? (
                          <div className="flex items-center space-x-2 flex-1">
                            <Input
                              value={service.title}
                              onChange={(e) => updateService(service.id, 'title', e.target.value)}
                              className="text-2xl font-bold text-navy-900 bg-white border-violet-300"
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') saveEdit(`service-title-${service.id}`)
                                if (e.key === 'Escape') cancelEdit(`service-title-${service.id}`)
                              }}
                              autoFocus
                            />
                            <Button size="sm" onClick={() => saveEdit(`service-title-${service.id}`)} className="bg-green-600 hover:bg-green-700">
                              <Save className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => cancelEdit(`service-title-${service.id}`)}>
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-2 group/title flex-1">
                            <h3 className="text-2xl font-bold text-navy-900">{service.title}</h3>
                            <Button 
                              size="sm" 
                              variant="ghost" 
                              onClick={() => startEdit(`service-title-${service.id}`)}
                              className="opacity-0 group-hover/title:opacity-100 transition-opacity text-violet-600 hover:text-violet-700"
                            >
                              <Edit3 className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                        {service.popular && <Badge className="bg-violet-100 text-violet-700">Popular</Badge>}
                      </div>
                      
                      {isEditing[`service-desc-${service.id}`] ? (
                        <div className="flex flex-col space-y-2 mb-4">
                          <Textarea
                            value={service.description}
                            onChange={(e) => updateService(service.id, 'description', e.target.value)}
                            className="text-navy-600 leading-relaxed bg-white border-violet-300 min-h-[80px]"
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && e.ctrlKey) saveEdit(`service-desc-${service.id}`)
                              if (e.key === 'Escape') cancelEdit(`service-desc-${service.id}`)
                            }}
                            autoFocus
                          />
                          <div className="flex items-center space-x-2">
                            <Button size="sm" onClick={() => saveEdit(`service-desc-${service.id}`)} className="bg-green-600 hover:bg-green-700">
                              <Save className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => cancelEdit(`service-desc-${service.id}`)}>
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                          <p className="text-xs text-navy-400">Press Ctrl+Enter to save</p>
                        </div>
                      ) : (
                        <div className="group/desc mb-4">
                          <p className="text-navy-600 leading-relaxed mb-2">{service.description}</p>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={() => startEdit(`service-desc-${service.id}`)}
                            className="opacity-0 group-hover/desc:opacity-100 transition-opacity text-violet-600 hover:text-violet-700"
                          >
                            <Edit3 className="w-4 h-4 mr-1" />
                            Edit description
                          </Button>
                        </div>
                      )}

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="text-center p-3 bg-gray-50 rounded-lg group/price">
                          {isEditing[`service-price-${service.id}`] ? (
                            <div className="flex flex-col items-center space-y-1">
                              <Input
                                value={service.price}
                                onChange={(e) => updateService(service.id, 'price', e.target.value)}
                                className="text-center text-lg font-bold text-gray-700 bg-white border-violet-300 w-20"
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') saveEdit(`service-price-${service.id}`)
                                  if (e.key === 'Escape') cancelEdit(`service-price-${service.id}`)
                                }}
                                autoFocus
                              />
                              <div className="flex space-x-1">
                                <Button size="xs" onClick={() => saveEdit(`service-price-${service.id}`)} className="bg-green-600 hover:bg-green-700 h-6 w-6 p-0">
                                  <Save className="w-3 h-3" />
                                </Button>
                                <Button size="xs" variant="outline" onClick={() => cancelEdit(`service-price-${service.id}`)} className="h-6 w-6 p-0">
                                  <X className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="cursor-pointer" onClick={() => startEdit(`service-price-${service.id}`)}>
                              <div className="text-2xl font-bold text-gray-700 group-hover/price:text-violet-600 transition-colors">{service.price}</div>
                              <div className="text-sm text-navy-500">Price</div>
                            </div>
                          )}
                        </div>
                        
                        <div className="text-center p-3 bg-gray-50 rounded-lg group/duration">
                          {isEditing[`service-duration-${service.id}`] ? (
                            <div className="flex flex-col items-center space-y-1">
                              <Input
                                value={service.duration}
                                onChange={(e) => updateService(service.id, 'duration', e.target.value)}
                                className="text-center text-lg font-bold text-gray-700 bg-white border-violet-300 w-20"
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') saveEdit(`service-duration-${service.id}`)
                                  if (e.key === 'Escape') cancelEdit(`service-duration-${service.id}`)
                                }}
                                autoFocus
                              />
                              <div className="flex space-x-1">
                                <Button size="xs" onClick={() => saveEdit(`service-duration-${service.id}`)} className="bg-green-600 hover:bg-green-700 h-6 w-6 p-0">
                                  <Save className="w-3 h-3" />
                                </Button>
                                <Button size="xs" variant="outline" onClick={() => cancelEdit(`service-duration-${service.id}`)} className="h-6 w-6 p-0">
                                  <X className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="cursor-pointer" onClick={() => startEdit(`service-duration-${service.id}`)}>
                              <div className="text-2xl font-bold text-gray-700 group-hover/duration:text-violet-600 transition-colors">{service.duration}</div>
                              <div className="text-sm text-navy-500">Timeline</div>
                            </div>
                          )}
                        </div>
                        
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-gray-500">{service.completionRate}%</div>
                          <div className="text-sm text-navy-500">Success Rate</div>
                        </div>
                        
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-center space-x-1">
                            <Star className="w-4 h-4 text-gray-400" />
                            <span className="text-xl font-bold text-gray-500">{service.rating}</span>
                          </div>
                          <div className="text-sm text-navy-500">{service.clients} clients</div>
                        </div>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-semibold text-navy-900 mb-3">What's included:</h4>
                        <div className="grid md:grid-cols-2 gap-2">
                          {service.features.map((feature, index) => (
                            <div key={index} className="flex items-center space-x-2 group/feature">
                              <CheckCircle className="w-4 h-4 text-gray-400" />
                              {isEditing[`service-feature-${service.id}-${index}`] ? (
                                <div className="flex items-center space-x-1 flex-1">
                                  <Input
                                    value={feature}
                                    onChange={(e) => updateServiceFeature(service.id, index, e.target.value)}
                                    className="text-navy-600 text-sm bg-white border-violet-300 flex-1"
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') saveEdit(`service-feature-${service.id}-${index}`)
                                      if (e.key === 'Escape') cancelEdit(`service-feature-${service.id}-${index}`)
                                    }}
                                    autoFocus
                                  />
                                  <Button size="xs" onClick={() => saveEdit(`service-feature-${service.id}-${index}`)} className="bg-green-600 hover:bg-green-700 h-6 w-6 p-0">
                                    <Save className="w-3 h-3" />
                                  </Button>
                                  <Button size="xs" variant="outline" onClick={() => cancelEdit(`service-feature-${service.id}-${index}`)} className="h-6 w-6 p-0">
                                    <X className="w-3 h-3" />
                                  </Button>
                                </div>
                              ) : (
                                <div className="flex items-center space-x-1 flex-1 cursor-pointer" onClick={() => startEdit(`service-feature-${service.id}-${index}`)}>
                                  <span className="text-navy-600 text-sm group-hover/feature:text-violet-600 transition-colors flex-1">{feature}</span>
                                  <Edit3 className="w-3 h-3 text-violet-600 opacity-0 group-hover/feature:opacity-100 transition-opacity" />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-navy-100">
                  <div className="flex items-center space-x-4 text-sm text-navy-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{service.steps} steps</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{service.clients} completed</span>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    className="bg-violet-600 hover:bg-violet-700 text-white"
                  >
                    Get Started
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Setup CTA */}
        <Card className="p-8 bg-gradient-to-br from-violet-50 to-navy-50 border-violet-100">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-navy-900 mb-4">Ready to Create Your Own Hub?</h3>
            <p className="text-navy-600 mb-6 max-w-2xl mx-auto">
              This template shows how your profile will look. Sign up to create your own personalized workflow hub 
              and start building your business with proven systems.
            </p>
            
            <div className="flex items-center justify-center space-x-4">
              <Link href="/auth">
                <Button size="lg" className="bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-700 hover:to-violet-800 text-white">
                  Get Started Today
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/workflow/builder">
                <Button size="lg" variant="outline" className="border-navy-200 text-navy-600 hover:bg-navy-50">
                  Create Workflow
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
