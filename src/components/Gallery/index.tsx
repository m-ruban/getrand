import React, { FC, ReactNode } from 'react';

import Button, { ButtonKind } from 'gg-ukit/components/Button';
import SearchAdd from 'gg-ukit/components/Icon/SearchAdd';
import Image, { BasicImageProps, ImageLoad } from 'gg-ukit/components/Image';
import HoveredImage from 'gg-ukit/components/Image/HoveredImage';
import Modal from 'gg-ukit/components/Modal';
import Slider from 'gg-ukit/components/Slider';
import Colors from 'gg-ukit/modules/colors';

import { gallerySrcImg } from 'modules/links';

import { useImageLoadType } from 'hooks/useImageLoadType';
import useZoom, { EMPTY_IMG } from 'hooks/useZoom';

import BlurredImage from 'components/BlurredImage';
import ModalImage from 'components/ModalImage';

import 'components/Gallery/gallery.less';

interface GalleryImage extends BasicImageProps {
    preview: string;
}

interface GalleryProps {
    slides?: GalleryImage[];
    note?: ReactNode;
}

const Gallery: FC<GalleryProps> = ({ slides, note }) => {
    const [zoom, setZoom] = useZoom();
    const imageLoadType = useImageLoadType();
    if (!slides?.length) {
        return null;
    }

    return (
        <div className="gallery-wrapper">
            <div className="gallery">
                <Modal
                    visible={zoom.show}
                    onClose={() => {
                        setZoom({ show: false, img: { ...EMPTY_IMG } });
                    }}
                >
                    <ModalImage alt={zoom.img.alt} src={gallerySrcImg(zoom.img.src)} />
                </Modal>
                <Slider
                    note={note}
                    slides={slides.map(({ alt, src, preview }) => {
                        return {
                            view: (
                                <BlurredImage src={gallerySrcImg(preview)} loading={imageLoadType}>
                                    <HoveredImage
                                        alt={alt}
                                        src={gallerySrcImg(preview)}
                                        loading={imageLoadType}
                                        hoverView={
                                            <Button
                                                kind={ButtonKind.Promo}
                                                onClick={() => {
                                                    setZoom({ show: true, img: { alt, src } });
                                                }}
                                                icon={<SearchAdd color={Colors.Secondary} />}
                                                rounded
                                            />
                                        }
                                    />
                                </BlurredImage>
                            ),
                            preview: <Image alt={alt} src={gallerySrcImg(preview)} loading={ImageLoad.Lazy} />,
                        };
                    })}
                />
            </div>
        </div>
    );
};

export default Gallery;
