import React, { FC, ReactElement } from 'react';

import Button, { ButtonKind } from 'gg-ukit/components/Button';
import SearchAdd from 'gg-ukit/components/Icon/SearchAdd';
import { BasicImageProps } from 'gg-ukit/components/Image';
import FramedImage, { FramedImageKind } from 'gg-ukit/components/Image/FramedImage';
import Modal from 'gg-ukit/components/Modal';
import Colors from 'gg-ukit/modules/colors';

import { gallerySrcImg } from 'modules/links';

import { useImageLoadType } from 'hooks/useImageLoadType';
import useZoom, { EMPTY_IMG } from 'hooks/useZoom';

import ModalImage from 'components/ModalImage';

import 'components/ArticleImage/articleImage.less';

interface ArticleImageProps extends BasicImageProps {
    preview: string;
    note?: string | string[] | ReactElement;
    kind?: FramedImageKind;
}

const ArticleImage: FC<ArticleImageProps> = ({ src, alt, preview, kind, note = '' }) => {
    const [zoom, setZoom] = useZoom();
    const imageLoadType = useImageLoadType();
    const caption = Array.isArray(note) ? note.join('') : note;
    return (
        <>
            <Modal
                visible={zoom.show}
                onClose={() => {
                    setZoom({ show: false, img: { ...EMPTY_IMG } });
                }}
            >
                <ModalImage alt={zoom.img.alt} src={gallerySrcImg(zoom.img.src)} />
            </Modal>
            <FramedImage
                alt={alt}
                src={gallerySrcImg(preview)}
                note={caption}
                kind={kind}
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
        </>
    );
};

export default ArticleImage;
