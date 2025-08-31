import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ImageUpload from "@/components/upload/ImageUpload";
import Upload from "@/components/ui/upload";
import { Plus } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "@/components/ui/use-toast";

const AddListingPage = () => {
  const navigate = useNavigate();
  const [propertyName, setPropertyName] = React.useState("");
  const [propertyAddress, setPropertyAddress] = React.useState("");
  const [propertyCostRange, setPropertyCostRange] = React.useState("");
  const [roomPhotoId, setRoomPhotoId] = React.useState<string | null>(null);
  const [bathroomPhotoId, setBathroomPhotoId] = React.useState<string | null>(null);
  const [drawingRoomPhotoId, setDrawingRoomPhotoId] = React.useState<string | null>(null);
  const [kitchenPhotoId, setKitchenPhotoId] = React.useState<string | null>(null);
  const [description, setDescription] = React.useState("");
  const [document, setDocument] = React.useState<File | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      propertyName &&
      propertyAddress &&
      propertyCostRange
    ) {
      const descriptionJson = {
        text: description,
        summary: description.slice(0, 100) + (description.length > 100 ? "..." : ""),
        wordCount: description.split(' ').length,
        createdAt: new Date().toISOString(),
        lastModified: new Date().toISOString(),
        sections: description.split('\n').filter(line => line.trim() !== '').map((section, index) => ({
          id: index + 1,
          content: section.trim()
        }))
      };

      axios.post("http://localhost:5090/addListing", {
        headers: {
          "Content-Type": "application/json",
        },
        propertyName: propertyName,
        propertyAddress: propertyAddress,
        propertyCostRange: propertyCostRange,
        roomPhotoId: roomPhotoId,
        bathroomPhotoId: bathroomPhotoId,
        drawingRoomPhotoId: drawingRoomPhotoId,
        kitchenPhotoId: kitchenPhotoId,
        description: descriptionJson,
      })
        .then(res => {
          console.log(res);
          toast({
            title: "Success!",
            description: "Property listed successfully.",
            variant: "default",
          });
          navigate("/dashboard");
        })
        .catch(err => {
          console.error("Error fetching response:", err);
          toast({
            title: "Error",
            description: "Failed to add property. Please try again.",
            variant: "destructive",
          });
        });
    } else {
      toast({
        title: "Warning",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center py-10 px-4">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0" 
        style={{
          backgroundImage: "url(https://t4.ftcdn.net/jpg/04/73/72/11/360_F_473721132_I9LNMCvx7Du6EdJNH91EywcNHzgtEclz.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: "0.8"
        }}
      />
      {/* Semi-transparent overlay */}
      <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px] z-0" />
      
      <div className="w-full max-w-2xl rounded-3xl shadow-2xl p-0 overflow-hidden flex flex-col relative z-10" 
           style={{background: 'linear-gradient(135deg, #fff 60%, #ffe5b4 100%)'}}>
        {/* Header Section */}
        <div className="p-8 flex flex-col items-center justify-center border-b border-amber-100">
          <h1 className="text-3xl font-extrabold text-amber-700 mb-2">Add New Listing</h1>
          <p className="text-gray-500 mb-2 text-center">Fill in property details and upload photos/documents.</p>
        </div>

        {/* Form Section */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <div>
                <Label htmlFor="propertyName">Property Name</Label>
                <Input
                  type="text"
                  id="propertyName"
                  value={propertyName}
                  onChange={(e) => setPropertyName(e.target.value)}
                  className="focus:border-amber-600 mt-2"
                  placeholder="e.g. Sunny Villa"
                  required
                />
              </div>
              <div>
                <Label htmlFor="propertyAddress">Property Address</Label>
                <Input
                  type="text"
                  id="propertyAddress"
                  value={propertyAddress}
                  onChange={(e) => setPropertyAddress(e.target.value)}
                  className="focus:border-amber-600 mt-2"
                  placeholder="123 Main St, City"
                  required
                />
              </div>
              <div>
                <Label htmlFor="propertyCostRange">Property Cost</Label>
                <div className="flex items-center mt-2">
                  <span className="mr-2 text-amber-700 font-bold">₹</span>
                  <Input
                    type="number"
                    id="propertyCostRange"
                    value={propertyCostRange}
                    onChange={(e) => setPropertyCostRange(e.target.value)}
                    className="focus:border-amber-600"
                    placeholder="e.g. 5000000"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="border-b border-amber-100 pb-2">
                <h3 className="text-xl font-semibold text-amber-700">Upload Property Photos</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-base font-semibold text-amber-700">Main Bedroom Photo</Label>
                  <ImageUpload 
                    id="roomPhoto" 
                    label="Upload Main Bedroom Photo (360° view recommended)" 
                    onUploadSuccess={(res) => {
                      setRoomPhotoId(res.data?.fileId);
                      console.log("Room photo uploaded:", res.data?.fileId);
                    }}
                    onUploadError={(error) => {
                      console.error("Room photo upload failed:", error);
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-base font-semibold text-amber-700">Bathroom Photo</Label>
                  <ImageUpload 
                    id="bathroomPhoto" 
                    label="Upload Bathroom Photo (360° view recommended)" 
                    onUploadSuccess={(res) => {
                      setBathroomPhotoId(res.data?.fileId);
                      console.log("Bathroom photo uploaded:", res.data?.fileId);
                    }}
                    onUploadError={(error) => {
                      console.error("Bathroom photo upload failed:", error);
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-base font-semibold text-amber-700">Living Room Photo</Label>
                  <ImageUpload 
                    id="drawingRoomPhoto" 
                    label="Upload Living Room Photo (360° view recommended)" 
                    onUploadSuccess={(res) => {
                      setDrawingRoomPhotoId(res.data?.fileId);
                      console.log("Drawing room photo uploaded:", res.data?.fileId);
                    }}
                    onUploadError={(error) => {
                      console.error("Drawing room photo upload failed:", error);
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-base font-semibold text-amber-700">Kitchen Photo</Label>
                  <ImageUpload 
                    id="kitchenPhoto" 
                    label="Upload Kitchen Photo (360° view recommended)" 
                    onUploadSuccess={(res) => {
                      setKitchenPhotoId(res.data?.fileId);
                      console.log("Kitchen photo uploaded:", res.data?.fileId);
                    }}
                    onUploadError={(error) => {
                      console.error("Kitchen photo upload failed:", error);
                    }}
                  />
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full p-3 border border-gray-300 rounded-lg focus:border-amber-600 focus:ring focus:ring-amber-200 mt-2"
                placeholder="Describe your property..."
              />
            </div>

            <div>
              <Label htmlFor="document">Upload Document</Label>
              <Upload 
                id="document" 
                onChange={(e) => setDocument(e.target.files?.[0] ?? null)} 
              />
            </div>

            <Button
              variant="hero"
              type="submit"
              className="w-full bg-gradient-to-r from-amber-600 to-yellow-500 text-white py-3 rounded-xl shadow-md hover:shadow-xl transition-transform transform hover:scale-105 text-lg font-semibold"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Listing
            </Button>
          </form>

          {/* Highlights & Testimonial Section */}
          <div className="mt-8 flex flex-col items-center">
            <h2 className="text-2xl font-extrabold text-amber-700 mb-2">Showcase Your Property</h2>
            <p className="text-gray-700 text-center mb-4 text-base">Highlight your best features, upload high-quality photos, and add a compelling description to attract buyers!</p>
            <div className="flex flex-row gap-8 mb-4">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-amber-600">500+</span>
                <span className="text-xs text-gray-500">Happy Buyers</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-amber-600">100%</span>
                <span className="text-xs text-gray-500">Verified Listings</span>
              </div>
            </div>
            <div className="bg-white/80 rounded-xl shadow px-4 py-2 mb-4 w-full">
              <span className="italic text-gray-600 text-sm">"The best platform to find your perfect home!"</span>
              <span className="block text-right text-xs text-amber-700 mt-1">— Recent Seller</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddListingPage;